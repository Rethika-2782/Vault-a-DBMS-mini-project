import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Contact = sequelize.define('Contact', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  name: { type: DataTypes.STRING(255), allowNull: false },
  phone: { type: DataTypes.STRING(50) },
  email: { type: DataTypes.STRING(255) },
  relationship: { type: DataTypes.STRING(100) },
  is_emergency: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'contacts',
  timestamps: true,
  underscored: true,
});

export default Contact;
