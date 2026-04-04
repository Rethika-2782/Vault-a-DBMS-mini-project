import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const AuditLog = sequelize.define('AuditLog', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER },
  action: { type: DataTypes.STRING(100), allowNull: false },
  table_name: { type: DataTypes.STRING(100) },
  record_id: { type: DataTypes.INTEGER },
  old_values: { type: DataTypes.JSON },
  new_values: { type: DataTypes.JSON },
}, {
  tableName: 'audit_logs',
  timestamps: true,
  underscored: true,
});

export default AuditLog;
