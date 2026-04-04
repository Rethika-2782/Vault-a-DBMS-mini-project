import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Profile = sequelize.define('Profile', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  full_name: { type: DataTypes.STRING(255) },
  student_id: { type: DataTypes.STRING(100) },
  college: { type: DataTypes.STRING(255) },
  cgpa: { type: DataTypes.DECIMAL(3, 2), validate: { min: 0, max: 10 } },
  notes: { type: DataTypes.TEXT },
  profile_image: { type: DataTypes.STRING(500) },
}, {
  tableName: 'profiles',
  timestamps: true,
  underscored: true,
});

export default Profile;
