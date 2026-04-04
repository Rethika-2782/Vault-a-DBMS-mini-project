import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const BankVault = sequelize.define('BankVault', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  bank_name: { type: DataTypes.STRING(255) },
  account_number_encrypted: { type: DataTypes.TEXT },
  ifsc: { type: DataTypes.STRING(50) },
  card_number_encrypted: { type: DataTypes.TEXT },
  pin_encrypted: { type: DataTypes.TEXT },
  cvv_encrypted: { type: DataTypes.TEXT },
}, {
  tableName: 'bank_vaults',
  timestamps: true,
  underscored: true,
});

export default BankVault;
