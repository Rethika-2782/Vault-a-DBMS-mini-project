# 🔐 Vaultéa – Personal Information Management System

<div align="center">

### Secure • Intelligent • Premium

A production-grade full-stack application that combines personal information management, financial tracking, secure vault storage, and advanced database engineering into a single platform.

Built with modern web technologies and designed to demonstrate enterprise-level DBMS concepts, security practices, and user experience design.

</div>

---

## ✨ Overview

Vaultéa is a comprehensive Personal Information Management System that enables users to securely manage personal data, diary entries, financial information, expenses, contacts, and analytics through an elegant and modern interface.

The project showcases advanced Database Management System concepts including normalization, triggers, stored procedures, views, indexing, transactions, audit logging, and secure data handling.

---

## 🚀 Key Features

### 🎬 Premium User Experience

* Cinematic 3-second brand intro animation
* Modern responsive interface
* Smooth transitions and micro-interactions
* Dashboard-driven navigation

### 🔐 Authentication & Security

* User Registration & Login
* JWT Authentication
* Two-Factor Authentication (OTP)
* Forgot Password Workflow
* Password Encryption with bcrypt
* AES-Encrypted Sensitive Data Storage
* Session Management
* Logout from All Devices

### 👤 Profile Management

* Student Profile System
* Academic Information
* CGPA Tracking (0–10 Scale)
* Personal Details Management

### 📖 Smart Diary

* Create and Manage Diary Entries
* Mood Tracking
* Search Functionality
* Pagination Support
* Automatic Word Count
* Entry Analytics

### 🏦 Secure Bank Vault

* Store Banking Information Securely
* AES Encryption Protection
* Confidential Data Management
* Access-Controlled Storage

### 💰 Expense Manager

* Income & Salary Tracking
* Expense Recording
* Category Management
* Financial Reports
* CSV Export
* Savings Analysis

### 📇 Trusted Contacts

* Contact Management
* Emergency Contact Flagging
* Quick Access Directory

### 📊 Analytics Dashboard

* Expense Trends
* Savings Reports
* Mood Distribution Analysis
* Login Activity Monitoring
* User Insights & Statistics

### 🛡 Security Center

* Password Management
* 2FA Configuration
* Session Monitoring
* Account Security Controls

---

# 🏗 Technology Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* Framer Motion
* Chart.js
* Axios

## Backend

* Node.js
* Express.js
* Sequelize ORM
* JWT Authentication
* bcrypt
* AES Encryption

## Database

* MySQL

---

# 🗄 Advanced DBMS Features

This project was specifically designed to demonstrate advanced Database Management System concepts.

### Database Design

✔ 3NF Normalized Schema

### SQL Features

✔ Stored Procedures

✔ Database Triggers

✔ Views

✔ Indexing

✔ Transactions

✔ Audit Logging

### Implemented Procedures

* Dashboard Statistics
* Savings Calculation
* OTP Cleanup

### Implemented Triggers

* Expense Validation
* Diary Word Count Automation
* Audit Trail Generation

### Implemented Views

* User Profile Summary
* Expense Analytics
* Login Activity Reports

---

# 📂 Project Structure

```bash
Vaultea/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── sql/
│   └── config/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── assets/
│
├── docs/
│   ├── ER_DIAGRAM.md
│   ├── NORMALIZATION.md
│   ├── API_DOCUMENTATION.md
│   └── SETUP_INSTRUCTIONS.md
│
└── README.md
```

---

# ⚡ Quick Start

## 1. Create Database

```sql
CREATE DATABASE vaultea;
```

## 2. Configure Backend

```bash
cd backend

npm install
```

Copy:

```bash
.env.example → .env
```

Configure your MySQL credentials.

---

## 3. Run Database Migrations

```bash
npm run db:migrate
```

---

## 4. Execute SQL Scripts

```bash
mysql -u root -p vaultea < backend/sql/triggers.sql
```

---

## 5. Configure Frontend

```bash
cd frontend

npm install
```

Copy:

```bash
.env.example → .env
```

---

## 6. Start Development Servers

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

---

## 🌐 Application URL

```bash
http://localhost:5173
```

---

# 📚 Documentation

* ER Diagram
* Database Normalization Report
* API Documentation
* Setup Instructions
* Security Architecture

Detailed documentation can be found inside the `docs/` directory.

---

# 🎯 Learning Outcomes

This project demonstrates:

* Full-Stack Web Development
* Database Design & Normalization
* Secure Authentication Systems
* Encryption Techniques
* Advanced SQL Programming
* REST API Development
* Data Visualization
* Enterprise Application Architecture

---

# 👩‍💻 Author

### Rethika S

Computer Science Engineering Student | Full Stack Developer | DBMS Enthusiast

Passionate about building secure, scalable, and user-centric software solutions while exploring modern web technologies and advanced database systems.

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

Your support helps showcase and improve future projects.
