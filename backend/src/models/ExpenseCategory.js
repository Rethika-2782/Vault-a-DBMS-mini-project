import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ExpenseCategory = sequelize.define('ExpenseCategory', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
}, {
  tableName: 'expense_categories',
  timestamps: true,
  underscored: true,
});

export default ExpenseCategory;
