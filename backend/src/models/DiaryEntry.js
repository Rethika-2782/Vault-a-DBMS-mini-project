import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const DiaryEntry = sequelize.define('DiaryEntry', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  mood: { type: DataTypes.STRING(50) },
  word_count: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  tableName: 'diary_entries',
  timestamps: true,
  underscored: true,
});

export default DiaryEntry;
