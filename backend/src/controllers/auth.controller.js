import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { sequelize, User, Profile, LoginHistory, AuditLog } from '../models/index.js';
import { createOTP, verifyOTP } from '../services/otp.service.js';
import config from '../config/index.js';
import { AppError } from '../middleware/errorHandler.js';

export async function register(req, res, next) {
  try {
    const { email, password, fullName, studentId, college, cgpa, notes } = req.body;
    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }
    const existing = await User.findOne({ where: { email } });
    if (existing) throw new AppError('Email already registered', 400);

    const transaction = await sequelize.transaction();
    try {
      const password_hash = await bcrypt.hash(password, config.bcryptRounds);
      const user = await User.create(
        { email, password_hash, role: 'user' },
        { transaction }
      );
      await Profile.create(
  {
    user_id: user.id,
    full_name: fullName || null,
    student_id: studentId || null,
    college: college || null,
    cgpa: cgpa ? parseFloat(cgpa) : null,
    notes: notes || null,
  },
  { transaction }
);
      await transaction.commit();

      const token = jwt.sign({ userId: user.id }, config.jwtSecret, {
        expiresIn: config.jwtExpiresIn,
      });

      res.status(201).json({
        message: 'Registration successful',
        token,
        user: { id: user.id, email: user.email, role: user.role },
      });
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password, otp } = req.body;
    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    const user = await User.findOne({ where: { email } });
    if (!user) throw new AppError('Invalid credentials', 401);

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) throw new AppError('Invalid credentials', 401);

    if (user.two_fa_enabled) {
      if (!otp) {
        const code = await createOTP(user.id, '2fa');
        const payload = {
          requiresOtp: true,
          message: 'OTP sent',
          tempToken: jwt.sign(
            { userId: user.id, pendingOtp: true },
            config.jwtSecret,
            { expiresIn: '5m' }
          ),
        };
        if (process.env.NODE_ENV === 'development') payload.otp = code;
        return res.json(payload);
      }
      const otpValid = await verifyOTP(user.id, otp, '2fa');
      if (!otpValid) throw new AppError('Invalid OTP', 401);
    }

    await LoginHistory.create({
      user_id: user.id,
      ip_address: req.ip || req.connection?.remoteAddress,
      user_agent: req.headers['user-agent'],
    });

    const token = jwt.sign({ userId: user.id }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) throw new AppError('Email is required', 400);

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.json({ message: 'If the email exists, a reset link has been sent.' });
    }

    const code = await createOTP(user.id, 'forgot_password');
    const tempToken = jwt.sign(
      { userId: user.id, purpose: 'forgot_password' },
      config.jwtSecret,
      { expiresIn: '10m' }
    );
    if (process.env.NODE_ENV === 'development') {
      return res.json({ message: 'OTP generated', otp: code, tempToken });
    }
    res.json({ message: 'If the email exists, a reset code has been sent.', tempToken });
  } catch (err) {
    next(err);
  }
}

export async function verifyOtp(req, res, next) {
  try {
    const { tempToken, otp, newPassword, purpose } = req.body;
    if (!tempToken || !otp) throw new AppError('Token and OTP required', 400);

    const decoded = jwt.verify(tempToken, config.jwtSecret);
    if (!decoded.userId) throw new AppError('Invalid token', 401);

    const otpPurpose = purpose || (newPassword ? 'forgot_password' : '2fa');
    const valid = await verifyOTP(decoded.userId, otp, otpPurpose);
    if (!valid) throw new AppError('Invalid or expired OTP', 401);

    const user = await User.findByPk(decoded.userId);
    if (!user) throw new AppError('User not found', 404);

    if (newPassword) {
      user.password_hash = await bcrypt.hash(newPassword, config.bcryptRounds);
      await user.save();
    }

    const token = jwt.sign({ userId: user.id }, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });

    res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}
