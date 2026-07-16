const express = require("express");
const router = express.Router();
const {
  createContact,
  getContacts,
  getContactById,
  deleteContact,
} = require("../controllers/contactController");

router.route("/").post(createContact).get(getContacts);
router.route("/:id").get(getContactById).delete(deleteContact);

module.exports = router;
