import { sequelize, Expense, ExpenseCategory, SalaryRecord } from '../models/index.js';
import { Op } from 'sequelize';
import { AppError } from '../middleware/errorHandler.js';

export async function getCategories(req, res, next) {
  try {
    const categories = await ExpenseCategory.findAll({ order: [['name']] });
    res.json(categories);
  } catch (err) {
    next(err);
  }
}

export async function getSalaryRecords(req, res, next) {
  try {
    const records = await SalaryRecord.findAll({
      where: { user_id: req.user.id },
      order: [['year', 'DESC'], ['month', 'DESC']],
    });
    res.json(records);
  } catch (err) {
    next(err);
  }
}

export async function createSalaryRecord(req, res, next) {
  try {
    const { month, year, amount } = req.body;
    if (!month || !year || amount == null) {
      throw new AppError('Month, year, and amount are required', 400);
    }
    const [record] = await SalaryRecord.findOrCreate({
      where: { user_id: req.user.id, month: parseInt(month), year: parseInt(year) },
      defaults: { amount: parseFloat(amount) },
    });
    if (record.amount !== parseFloat(amount)) {
      await record.update({ amount: parseFloat(amount) });
    }
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
}

export async function getExpenses(req, res, next) {
  try {
    const { month, year, categoryId } = req.query;
    const where = { user_id: req.user.id };
    if (month && year) {
      const start = new Date(parseInt(year), parseInt(month) - 1, 1);
      const end = new Date(parseInt(year), parseInt(month), 0);
      where.date = { [Op.between]: [start, end] };
    }
    if (categoryId) where.category_id = categoryId;
    const expenses = await Expense.findAll({
      where,
      include: [{ model: ExpenseCategory, as: 'ExpenseCategory', attributes: ['id', 'name'] }],
      order: [['date', 'DESC']],
    });
    res.json(expenses);
  } catch (err) {
    next(err);
  }
}

export async function createExpense(req, res, next) {
  try {
    const { category_id, amount, date, description, salary_id } = req.body;
    if (!category_id || amount == null || !date) {
      throw new AppError('Category, amount, and date are required', 400);
    }
    const expense = await Expense.create({
      user_id: req.user.id,
      category_id,
      amount: parseFloat(amount),
      date,
      description: description || null,
      salary_id: salary_id || null,
    });
    const withCategory = await Expense.findByPk(expense.id, {
      include: [{ model: ExpenseCategory, as: 'ExpenseCategory', attributes: ['id', 'name'] }],
    });
    res.status(201).json(withCategory);
  } catch (err) {
    next(err);
  }
}

export async function updateExpense(req, res, next) {
  try {
    const expense = await Expense.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!expense) throw new AppError('Expense not found', 404);
    const { category_id, amount, date, description } = req.body;
    const updates = {};
    if (category_id !== undefined) updates.category_id = category_id;
    if (amount !== undefined) updates.amount = parseFloat(amount);
    if (date !== undefined) updates.date = date;
    if (description !== undefined) updates.description = description;
    await expense.update(updates);
    const withCategory = await Expense.findByPk(expense.id, {
      include: [{ model: ExpenseCategory, as: 'ExpenseCategory', attributes: ['id', 'name'] }],
    });
    res.json(withCategory);
  } catch (err) {
    next(err);
  }
}

export async function deleteExpense(req, res, next) {
  try {
    const expense = await Expense.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!expense) throw new AppError('Expense not found', 404);
    await expense.destroy();
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    next(err);
  }
}
