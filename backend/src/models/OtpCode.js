import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const OtpCode = sequelize.define('OtpCode', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  code: { type: DataTypes.STRING(10), allowNull: false },
  purpose: { type: DataTypes.ENUM('2fa', 'forgot_password'), allowNull: false },
  expires_at: { type: DataTypes.DATE, allowNull: false },
  used: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'otp_codes',
  timestamps: true,
  underscored: true,
});

export default OtpCode;
