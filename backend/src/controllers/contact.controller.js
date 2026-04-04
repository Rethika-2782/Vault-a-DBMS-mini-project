import { Contact } from '../models/index.js';
import { AppError } from '../middleware/errorHandler.js';

export async function getContacts(req, res, next) {
  try {
    const contacts = await Contact.findAll({
      where: { user_id: req.user.id },
      order: [['is_emergency', 'DESC'], ['name']],
    });
    res.json(contacts);
  } catch (err) {
    next(err);
  }
}

export async function getContact(req, res, next) {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!contact) throw new AppError('Contact not found', 404);
    res.json(contact);
  } catch (err) {
    next(err);
  }
}

export async function createContact(req, res, next) {
  try {
    const { name, phone, email, relationship, is_emergency } = req.body;
    if (!name) throw new AppError('Name is required', 400);
    const contact = await Contact.create({
      user_id: req.user.id,
      name,
      phone: phone || null,
      email: email || null,
      relationship: relationship || null,
      is_emergency: !!is_emergency,
    });
    res.status(201).json(contact);
  } catch (err) {
    next(err);
  }
}

export async function updateContact(req, res, next) {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!contact) throw new AppError('Contact not found', 404);
    const { name, phone, email, relationship, is_emergency } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (phone !== undefined) updates.phone = phone;
    if (email !== undefined) updates.email = email;
    if (relationship !== undefined) updates.relationship = relationship;
    if (is_emergency !== undefined) updates.is_emergency = !!is_emergency;
    await contact.update(updates);
    res.json(contact);
  } catch (err) {
    next(err);
  }
}

export async function deleteContact(req, res, next) {
  try {
    const contact = await Contact.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!contact) throw new AppError('Contact not found', 404);
    await contact.destroy();
    res.json({ message: 'Contact deleted' });
  } catch (err) {
    next(err);
  }
}
