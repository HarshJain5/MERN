const { loginUser } = require("./controllers/userController.js");
const User = require("./models/userSchema.js");

const call = async (body) => {
  const req = { body };
  let status, json;
  const res = { status(c) { status = c; return this; }, json(o) { json = o; return this; } };
  await loginUser(req, res);
  return { status, json };
};

(async () => {
  let pass = 0, fail = 0;
  const check = (name, cond, detail) => {
    if (cond) { pass++; console.log("PASS:", name); }
    else { fail++; console.log("FAIL:", name, "-", detail); }
  };

  // 1. undefined body (Express 5, no parsed body) -> 400, no crash
  let r = await call(undefined);
  check("undefined body -> 400", r.status === 400 && r.json.message === "username and password are required", JSON.stringify(r));

  // 2. missing password -> 400
  r = await call({ username: "a" });
  check("missing password -> 400", r.status === 400, JSON.stringify(r));

  // 3. unknown user -> 401
  User.findOne = async () => null;
  r = await call({ username: "ghost", password: "x" });
  check("unknown user -> 401", r.status === 401 && r.json.message === "Invalid username or password", JSON.stringify(r));

  // 4. wrong password -> 401 (same message, no user enumeration)
  User.findOne = async () => ({ _id: "1", username: "ram", password: "secret", role: "user" });
  r = await call({ username: "ram", password: "wrong" });
  check("wrong password -> 401", r.status === 401 && r.json.message === "Invalid username or password", JSON.stringify(r));

  // 5. correct credentials -> 200, no password leaked
  r = await call({ username: "ram", password: "secret" });
  check("correct login -> 200", r.status === 200 && r.json.success === true, JSON.stringify(r));
  check("response hides password", r.json.data && r.json.data.password === undefined && r.json.data.username === "ram", JSON.stringify(r));

  // 6. db error -> 500
  User.findOne = async () => { throw new Error("db down"); };
  r = await call({ username: "ram", password: "secret" });
  check("db error -> 500", r.status === 500 && r.json.message === "db down", JSON.stringify(r));

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("THREW:", e); process.exit(1); });
