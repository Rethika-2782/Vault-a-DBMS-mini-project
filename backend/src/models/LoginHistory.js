import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const LoginHistory = sequelize.define('LoginHistory', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  ip_address: { type: DataTypes.STRING(45) },
  user_agent: { type: DataTypes.TEXT },
}, {
  tableName: 'login_history',
  timestamps: true,
  underscored: true,
  createdAt: 'login_at',
  updatedAt: false,
});

export default LoginHistory;
