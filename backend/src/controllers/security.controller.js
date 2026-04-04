import bcrypt from 'bcrypt';
import { User, LoginHistory } from '../models/index.js';
import { createOTP } from '../services/otp.service.js';
import config from '../config/index.js';
import { AppError } from '../middleware/errorHandler.js';

export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      throw new AppError('Current and new password are required', 400);
    }
    const user = await User.findByPk(req.user.id);
    const valid = await bcrypt.compare(currentPassword, user.password_hash);
    if (!valid) throw new AppError('Current password is incorrect', 401);
    user.password_hash = await bcrypt.hash(newPassword, config.bcryptRounds);
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    next(err);
  }
}

export async function get2FAStatus(req, res, next) {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['two_fa_enabled'] });
    res.json({ twoFaEnabled: user.two_fa_enabled });
  } catch (err) {
    next(err);
  }
}

export async function enable2FA(req, res, next) {
  try {
    const user = await User.findByPk(req.user.id);
    const code = await createOTP(user.id, '2fa');
    user.two_fa_enabled = true;
    await user.save();
    res.json({
      message: '2FA enabled',
      otp: process.env.NODE_ENV === 'development' ? code : undefined,
    });
  } catch (err) {
    next(err);
  }
}

export async function disable2FA(req, res, next) {
  try {
    const user = await User.findByPk(req.user.id);
    user.two_fa_enabled = false;
    await user.save();
    res.json({ message: '2FA disabled' });
  } catch (err) {
    next(err);
  }
}

export async function getSessions(req, res, next) {
  try {
    const sessions = await LoginHistory.findAll({
      where: { user_id: req.user.id },
      order: [['login_at', 'DESC']],
      limit: 20,
    });
    res.json(sessions);
  } catch (err) {
    next(err);
  }
}

export async function logoutAll(req, res, next) {
  try {
    await LoginHistory.destroy({ where: { user_id: req.user.id } });
    res.json({ message: 'All sessions cleared. Please log in again.' });
  } catch (err) {
    next(err);
  }
}
