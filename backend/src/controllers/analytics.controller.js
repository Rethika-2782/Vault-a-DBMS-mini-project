import { sequelize, Expense, DiaryEntry, SalaryRecord, LoginHistory, Profile, BankVault, Contact } from '../models/index.js';
import { Op } from 'sequelize';

export async function getDashboardStats(req, res, next) {
  try {
    const [, profileCount] = await Profile.findAndCountAll({ where: { user_id: req.user.id } });
    const [, diaryCount] = await DiaryEntry.findAndCountAll({ where: { user_id: req.user.id } });
    const [, bankCount] = await BankVault.findAndCountAll({ where: { user_id: req.user.id } });
    const [, expenseCount] = await Expense.findAndCountAll({ where: { user_id: req.user.id } });
    const [, contactCount] = await Contact.findAndCountAll({ where: { user_id: req.user.id } });
    res.json({
      profileCount: profileCount > 0 ? 1 : 0,
      diaryCount,
      bankVaultCount: bankCount,
      expenseCount,
      contactCount,
    });
  } catch (err) {
    next(err);
  }
}

export async function getExpenseTrends(req, res, next) {
  try {
    const { months = 6 } = req.query;
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - parseInt(months));

    const trends = await Expense.findAll({
      where: { user_id: req.user.id, date: { [Op.gte]: startDate } },
      attributes: [
        [sequelize.fn('MONTH', sequelize.col('date')), 'month'],
        [sequelize.fn('YEAR', sequelize.col('date')), 'year'],
        [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
      ],
      group: [sequelize.fn('MONTH', sequelize.col('date')), sequelize.fn('YEAR', sequelize.col('date'))],
      order: [[sequelize.fn('YEAR', sequelize.col('date'))], [sequelize.fn('MONTH', sequelize.col('date'))]],
      raw: true,
    });
    res.json(trends);
  } catch (err) {
    next(err);
  }
}

export async function getMoodDistribution(req, res, next) {
  try {
    const distribution = await DiaryEntry.findAll({
      where: { user_id: req.user.id, mood: { [Op.ne]: null } },
      attributes: [
        'mood',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
      ],
      group: ['mood'],
      raw: true,
    });
    res.json(distribution);
  } catch (err) {
    next(err);
  }
}

export async function getSavings(req, res, next) {
  try {
    const { month, year } = req.query;
    const m = month ? parseInt(month) : new Date().getMonth() + 1;
    const y = year ? parseInt(year) : new Date().getFullYear();

    const salaryRecord = await SalaryRecord.findOne({
      where: { user_id: req.user.id, month: m, year: y },
    });
    const salary = parseFloat(salaryRecord?.amount || 0);

    const start = new Date(y, m - 1, 1);
    const end = new Date(y, m, 0);
    const expenseRows = await Expense.findAll({
      where: { user_id: req.user.id, date: { [Op.between]: [start, end] } },
      attributes: [[sequelize.fn('SUM', sequelize.col('amount')), 'total']],
      raw: true,
    });
    const expenses = parseFloat(expenseRows[0]?.total || 0);
    const savings = salary - expenses;
    const percentage = salary > 0 ? ((savings / salary) * 100).toFixed(2) : 0;

    res.json({ salary, expenses, savings, savingsPercentage: parseFloat(percentage) });
  } catch (err) {
    next(err);
  }
}

export async function getLoginActivity(req, res, next) {
  try {
    const { limit = 10 } = req.query;
    const sessions = await LoginHistory.findAll({
      where: { user_id: req.user.id },
      order: [['login_at', 'DESC']],
      limit: parseInt(limit),
    });
    res.json(sessions);
  } catch (err) {
    next(err);
  }
}
