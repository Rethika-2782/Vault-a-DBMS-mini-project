import { OtpCode } from '../models/index.js';
import { Op } from 'sequelize';

const OTP_EXPIRY_MINUTES = 10;
const OTP_LENGTH = 6;

export function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function createOTP(userId, purpose = '2fa') {
  const code = generateOTP();
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  await OtpCode.create({ user_id: userId, code, purpose, expires_at: expiresAt });
  return code;
}

export async function verifyOTP(userId, code, purpose = '2fa') {
  const otp = await OtpCode.findOne({
    where: {
      user_id: userId,
      code,
      purpose,
      used: false,
      expires_at: { [Op.gt]: new Date() },
    },
  });
  if (!otp) return false;
  await otp.update({ used: true });
  return true;
}

export async function getOTPForUser(userId, purpose) {
  const otp = await OtpCode.findOne({
    where: {
      user_id: userId,
      purpose,
      used: false,
      expires_at: { [Op.gt]: new Date() },
    },
    order: [['created_at', 'DESC']],
  });
  return otp?.code || null;
}
