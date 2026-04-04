# Vaultéa – Personal Information Management System (Advanced DBMS Edition)

A production-grade academic DBMS project with a premium UI, full-stack implementation, and comprehensive database features.

## Features

- **Brand Intro**: Cinematic 3-second logo animation
- **Auth**: Register, Login, 2FA (OTP), Forgot Password
- **Dashboard**: Profile, Diary, Bank Vault, Expenses, Contacts, Analytics, Security
- **My Profile**: Student profile with CGPA (0–10)
- **Diary**: Entries with mood, search, pagination, word count
- **Bank Vault**: AES-encrypted storage for bank details
- **Expense Manager**: Salary, expenses, categories, charts, CSV export
- **Contacts**: Trusted contacts with emergency flag
- **Analytics**: Expense trends, mood distribution, savings, login activity
- **Security Center**: Change password, 2FA, sessions, logout all

## Tech Stack

- **Frontend**: React, Vite, TailwindCSS, Framer Motion, Chart.js, Axios
- **Backend**: Node.js, Express, MySQL, Sequelize, JWT, bcrypt, AES encryption

## DBMS Features

- 3NF normalized schema
- Triggers (audit, expense validation, word count)
- Stored procedures (dashboard stats, savings, OTP cleanup)
- Views (user profiles, expense summary, login activity)
- Transactions, indexing, audit logging

## Quick Start

1. Create MySQL database: `CREATE DATABASE vaultea;`
2. Copy `backend/.env.example` to `backend/.env` and configure
3. Run `cd backend && npm install && npm run db:migrate`
4. Run `mysql -u root -p vaultea < backend/sql/triggers.sql`
5. Copy `frontend/.env.example` to `frontend/.env`
6. Run `cd frontend && npm install && npm run dev`
7. Run `cd backend && npm run dev`
8. Open http://localhost:5173

See [docs/SETUP_INSTRUCTIONS.md](docs/SETUP_INSTRUCTIONS.md) for full setup.

## Documentation

- [ER Diagram](docs/ER_DIAGRAM.md)
- [Normalization](docs/NORMALIZATION.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Setup Instructions](docs/SETUP_INSTRUCTIONS.md)

## Project Structure

```
Vaultea/
├── backend/          # Express API, Sequelize, MySQL
├── frontend/         # React Vite SPA
├── docs/             # Documentation
└── README.md
```
