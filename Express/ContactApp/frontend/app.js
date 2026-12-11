// Base URL of the Express backend (backend/.env me PORT=8000 hai)
const API = "http://localhost:8000/api";

const state = { contacts: [], query: "", loc: "", editingId: null, detailId: null, backendUp: false };

// Backend schema ke same rules (models/contactSchema.js)
const PHONE_RE = /^[6-9][0-9]{9}$/;
const AVATAR_COLORS = ["#0e6b5c", "#8a5a2b", "#31577b", "#7a3b4f", "#4a5d3a", "#3e4a5a"];

const $ = (id) => document.getElementById(id);
const els = {
  grid: $("grid"), loading: $("loadingRow"), empty: $("emptyState"),
  emptyTitle: $("emptyTitle"), emptyText: $("emptyText"),
  stats: $("statsLine"), search: $("searchInput"),
  apiDot: $("apiDot"), apiText: $("apiText"),
  formOverlay: $("formOverlay"), form: $("contactForm"), formTitle: $("formTitle"),
  formError: $("formError"), formSave: $("formSave"),
  detailOverlay: $("detailOverlay"), detailName: $("detailName"), detailBody: $("detailBody"),
};

// ---------- API layer (backend/Routes/cntRouter.js se match) ----------
async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  let body = null;
  try { body = await res.json(); } catch { /* empty body */ }
  if (!res.ok) throw new Error((body && body.message) || `Request failed (${res.status})`);
  return body;
}

const api = {
  list: () => request("/getcontact").catch((err) => {
    // backend khali list par 404 bhejta hai -> use empty samjho
    if (err.message === "No contacts found") return { data: [] };
    throw err;
  }),
  create: (data) => request("/contact", { method: "POST", body: JSON.stringify(data) }),
  single: (id) => request(`/getcontact/${id}`),
  update: (id, data) => request(`/updatecontact/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  remove: (id) => request(`/deletecontact/${id}`, { method: "DELETE" }),
};

// ---------- helpers ----------
function toast(msg, type = "") {
  const div = document.createElement("div");
  div.className = "toast " + type;
  div.textContent = msg;
  $("toasts").appendChild(div);
  setTimeout(() => div.remove(), 3200);
}

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function initials(fname, lname) {
  return ((fname || "?")[0] + (lname || "")[0]).toUpperCase();
}

function avatarColor(fname, lname) {
  const name = `${fname}${lname}`;
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

function validateContact({ fname, lname, phno, loc }) {
  if (!fname || !lname || !phno || !loc) return "All fields are required.";
  if (fname.trim().length < 2 || lname.trim().length < 2) return "First and last name need at least 2 characters.";
  if (!PHONE_RE.test(phno.trim())) return "Phone must be 10 digits starting with 6, 7, 8 or 9.";
  if (!["mobile", "sim", "email"].includes(loc)) return "Location must be mobile, sim or email.";
  return null;
}

// ---------- rendering ----------
function filteredContacts() {
  const q = state.query.trim().toLowerCase();
  return state.contacts.filter((c) => {
    if (state.loc && c.loc !== state.loc) return false;
    if (!q) return true;
    return `${c.fname} ${c.lname} ${c.phno}`.toLowerCase().includes(q);
  });
}

function renderStats() {
  const total = state.contacts.length;
  const count = (loc) => state.contacts.filter((c) => c.loc === loc).length;
  els.stats.innerHTML = total === 0
    ? "No contacts saved yet."
    : `<strong>${total}</strong> contact${total === 1 ? "" : "s"} — ` +
      `<strong>${count("mobile")}</strong> mobile · <strong>${count("sim")}</strong> SIM · <strong>${count("email")}</strong> email`;
}

const ICONS = {
  edit: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>',
};

function render() {
  renderStats();
  const list = filteredContacts();
  els.grid.innerHTML = "";

  const isFiltering = state.query.trim() !== "" || state.loc !== "";
  els.empty.hidden = list.length !== 0;
  if (list.length === 0) {
    els.emptyTitle.textContent = state.contacts.length === 0 ? "No contacts yet" : "No matches";
    els.emptyText.textContent = state.contacts.length === 0
      ? "Save your first contact and it will show up here."
      : "Try a different search or filter.";
    $("emptyAddBtn").style.display = state.contacts.length === 0 ? "" : "none";
    return;
  }
  if (!isFiltering) $("emptyAddBtn").style.display = "";

  for (const c of list) {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="card-top">
        <span class="avatar" style="background:${avatarColor(c.fname, c.lname)}">${escapeHtml(initials(c.fname, c.lname))}</span>
        <div>
          <h3 class="card-name">${escapeHtml(c.fname)} ${escapeHtml(c.lname)}</h3>
          <p class="card-phone">${escapeHtml(c.phno)}</p>
        </div>
      </div>
      <div class="card-foot">
        <span class="badge ${escapeHtml(c.loc)}">${escapeHtml(c.loc)}</span>
        <span class="card-actions">
          <button class="icon-btn" data-action="edit" aria-label="Edit">${ICONS.edit}</button>
          <button class="icon-btn danger" data-action="delete" aria-label="Delete">${ICONS.trash}</button>
        </span>
      </div>`;
    card.addEventListener("click", (e) => {
      const action = e.target.closest("button")?.dataset.action;
      if (action === "edit") { e.stopPropagation(); openForm(c); return; }
      if (action === "delete") { e.stopPropagation(); askDelete(c); return; }
      openDetail(c._id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") openDetail(c._id);
    });
    els.grid.appendChild(card);
  }
}

async function loadContacts() {
  els.loading.hidden = false;
  els.grid.innerHTML = "";
  els.empty.hidden = true;
  try {
    const body = await api.list();
    state.contacts = body.data || [];
    setBackendStatus(true, `Connected · ${state.contacts.length} saved`);
    render();
  } catch (err) {
    setBackendStatus(false, "Backend not reachable");
    els.stats.textContent = "Could not reach the backend. Start it with `npm start` in backend/ and refresh.";
  } finally {
    els.loading.hidden = true;
  }
}

function setBackendStatus(ok, text) {
  state.backendUp = ok;
  els.apiDot.className = "dot " + (ok ? "ok" : "bad");
  els.apiText.textContent = text;
}

// ---------- add / edit form ----------
function openForm(contact = null) {
  state.editingId = contact?._id || null;
  els.formTitle.textContent = contact ? "Edit contact" : "Add contact";
  els.formSave.textContent = contact ? "Save changes" : "Save contact";
  els.form.fname.value = contact?.fname || "";
  els.form.lname.value = contact?.lname || "";
  els.form.phno.value = contact?.phno || "";
  els.form.loc.value = contact?.loc || "mobile";
  showFormError(null);
  els.formOverlay.hidden = false;
  els.form.fname.focus();
}

function closeForm() {
  els.formOverlay.hidden = true;
  els.form.reset();
  state.editingId = null;
}

function showFormError(msg) {
  els.formError.hidden = !msg;
  els.formError.textContent = msg || "";
}

els.form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    fname: els.form.fname.value.trim(),
    lname: els.form.lname.value.trim(),
    phno: els.form.phno.value.trim(),
    loc: els.form.loc.value,
  };
  const problem = validateContact(data);
  if (problem) { showFormError(problem); return; }

  els.formSave.disabled = true;
  try {
    if (state.editingId) {
      await api.update(state.editingId, data);
      toast("Contact updated.");
    } else {
      await api.create(data);
      toast("Contact saved.");
    }
    closeForm();
    await loadContacts();
  } catch (err) {
    showFormError(err.message);
  } finally {
    els.formSave.disabled = false;
  }
});

// ---------- detail view ----------
async function openDetail(id) {
  try {
    const body = await api.single(id);
    const c = body.data;
    state.detailId = c._id;
    els.detailName.textContent = `${c.fname} ${c.lname}`;
    els.detailBody.innerHTML = `
      <dt>First name</dt><dd>${escapeHtml(c.fname)}</dd>
      <dt>Last name</dt><dd>${escapeHtml(c.lname)}</dd>
      <dt>Phone</dt><dd>${escapeHtml(c.phno)}</dd>
      <dt>Saved in</dt><dd><span class="badge ${escapeHtml(c.loc)}">${escapeHtml(c.loc)}</span></dd>`;
    $("detailCall").href = `tel:${encodeURIComponent(c.phno)}`;
    els.detailOverlay.hidden = false;
  } catch (err) {
    toast(err.message, "error");
  }
}

function closeDetail() {
  els.detailOverlay.hidden = true;
  state.detailId = null;
}

// ---------- delete ----------
async function askDelete(contact) {
  const target = contact || state.contacts.find((c) => c._id === state.detailId);
  if (!target) return;
  if (!confirm(`Delete ${target.fname} ${target.lname}?`)) return;
  try {
    await api.remove(target._id);
    toast("Contact deleted.");
    closeDetail();
    await loadContacts();
  } catch (err) {
    toast(err.message, "error");
  }
}

// ---------- events ----------
$("addBtn").addEventListener("click", () => openForm());
$("emptyAddBtn").addEventListener("click", () => openForm());
$("formClose").addEventListener("click", closeForm);
$("formCancel").addEventListener("click", closeForm);
$("detailClose").addEventListener("click", closeDetail);
$("detailDelete").addEventListener("click", () => askDelete());
$("detailEdit").addEventListener("click", () => {
  const c = state.contacts.find((x) => x._id === state.detailId);
  closeDetail();
  if (c) openForm(c);
});

for (const overlay of [els.formOverlay, els.detailOverlay]) {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) { closeForm(); closeDetail(); }
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeForm(); closeDetail(); }
});

els.search.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    state.loc = chip.dataset.loc;
    render();
  });
});

// ---------- init ----------
$("apiBaseLabel").textContent = API;
loadContacts();
