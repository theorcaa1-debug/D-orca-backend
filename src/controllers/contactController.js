const Contact = require('../models/Contact');

// POST /api/contact
const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const entry = await Contact.create({ name, email, subject, message });
    res.status(201).json({ message: 'Message received. We\'ll be in touch soon!', id: entry._id });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/contacts  (admin)
const getContacts = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const contacts = await Contact.find(filter).sort('-createdAt');
    res.json(contacts);
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/contacts/:id  (admin)
const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact, getContacts, updateContact };
