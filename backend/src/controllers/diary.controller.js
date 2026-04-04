import { DiaryEntry } from '../models/index.js';
import { Op } from 'sequelize';
import { AppError } from '../middleware/errorHandler.js';

export async function getEntries(req, res, next) {
  try {
    const { page = 1, limit = 10, search, mood } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const where = { user_id: req.user.id };
    if (search) {
      where.content = { [Op.like]: `%${search}%` };
    }
    if (mood) {
      where.mood = mood;
    }
    const { count, rows } = await DiaryEntry.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [['created_at', 'DESC']],
    });
    res.json({ entries: rows, total: count, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    next(err);
  }
}

export async function getEntry(req, res, next) {
  try {
    const entry = await DiaryEntry.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!entry) throw new AppError('Entry not found', 404);
    res.json(entry);
  } catch (err) {
    next(err);
  }
}

export async function createEntry(req, res, next) {
  try {
    const { content, mood } = req.body;
    if (!content) throw new AppError('Content is required', 400);
    const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
    const entry = await DiaryEntry.create({
      user_id: req.user.id,
      content,
      mood: mood || null,
      word_count: wordCount,
    });
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
}

export async function updateEntry(req, res, next) {
  try {
    const entry = await DiaryEntry.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!entry) throw new AppError('Entry not found', 404);
    const { content, mood } = req.body;
    const updates = {};
    if (content !== undefined) {
      updates.content = content;
      updates.word_count = content.trim().split(/\s+/).filter(Boolean).length;
    }
    if (mood !== undefined) updates.mood = mood;
    await entry.update(updates);
    res.json(entry);
  } catch (err) {
    next(err);
  }
}

export async function deleteEntry(req, res, next) {
  try {
    const entry = await DiaryEntry.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!entry) throw new AppError('Entry not found', 404);
    await entry.destroy();
    res.json({ message: 'Entry deleted' });
  } catch (err) {
    next(err);
  }
}
