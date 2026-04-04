import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const SalaryRecord = sequelize.define('SalaryRecord', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  month: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 12 } },
  year: { type: DataTypes.INTEGER, allowNull: false },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
}, {
  tableName: 'salary_records',
  timestamps: true,
  underscored: true,
});

export default SalaryRecord;
