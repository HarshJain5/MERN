const { Router } = require("express");
const { createContact, allContacts, deleteContact, singleContact, updateContact } = require("../Controller/cntController");
const router = Router();

router.post("/contact", createContact);
router.get("/getcontact", allContacts);
router.get("/getcontact/:id", singleContact);
router.put("/updatecontact/:id", updateContact);
router.delete("/deletecontact/:id", deleteContact);


module.exports = router;
