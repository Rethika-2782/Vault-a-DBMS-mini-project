import sequelize from '../config/database.js';
import User from './User.js';
import Profile from './Profile.js';
import DiaryEntry from './DiaryEntry.js';
import BankVault from './BankVault.js';
import ExpenseCategory from './ExpenseCategory.js';
import SalaryRecord from './SalaryRecord.js';
import Expense from './Expense.js';
import Contact from './Contact.js';
import LoginHistory from './LoginHistory.js';
import AuditLog from './AuditLog.js';
import OtpCode from './OtpCode.js';

User.hasOne(Profile, { foreignKey: 'user_id' });
Profile.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(DiaryEntry, { foreignKey: 'user_id' });
DiaryEntry.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(BankVault, { foreignKey: 'user_id' });
BankVault.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(SalaryRecord, { foreignKey: 'user_id' });
SalaryRecord.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Expense, { foreignKey: 'user_id' });
Expense.belongsTo(User, { foreignKey: 'user_id' });
Expense.belongsTo(SalaryRecord, { foreignKey: 'salary_id' });
Expense.belongsTo(ExpenseCategory, { foreignKey: 'category_id' });
SalaryRecord.hasMany(Expense, { foreignKey: 'salary_id' });
ExpenseCategory.hasMany(Expense, { foreignKey: 'category_id' });

User.hasMany(Contact, { foreignKey: 'user_id' });
Contact.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(LoginHistory, { foreignKey: 'user_id' });
LoginHistory.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(AuditLog, { foreignKey: 'user_id' });
AuditLog.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(OtpCode, { foreignKey: 'user_id' });
OtpCode.belongsTo(User, { foreignKey: 'user_id' });

export {
  sequelize,
  User,
  Profile,
  DiaryEntry,
  BankVault,
  ExpenseCategory,
  SalaryRecord,
  Expense,
  Contact,
  LoginHistory,
  AuditLog,
  OtpCode,
};
