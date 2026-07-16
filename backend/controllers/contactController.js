const Contact = require("../models/Contact");

// @route  POST /api/contact
// @desc   Create a new contact/enquiry submission
exports.createContact = async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email and message are required." });
    }

    const contact = await Contact.create({ name, email, phone, service, message });
    return res.status(201).json({ message: "Enquiry submitted successfully.", data: contact });
  } catch (err) {
    return res.status(500).json({ message: "Server error while saving enquiry.", error: err.message });
  }
};

// @route  GET /api/contact
// @desc   Get all contact/enquiry submissions
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({ count: contacts.length, data: contacts });
  } catch (err) {
    return res.status(500).json({ message: "Server error while fetching enquiries.", error: err.message });
  }
};

// @route  GET /api/contact/:id
// @desc   Get a single contact/enquiry by id
exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Enquiry not found." });
    return res.status(200).json({ data: contact });
  } catch (err) {
    return res.status(500).json({ message: "Server error.", error: err.message });
  }
};

// @route  DELETE /api/contact/:id
// @desc   Delete a contact/enquiry by id
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: "Enquiry not found." });
    return res.status(200).json({ message: "Enquiry deleted successfully." });
  } catch (err) {
    return res.status(500).json({ message: "Server error.", error: err.message });
  }
};
