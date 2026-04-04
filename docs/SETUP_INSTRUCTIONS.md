# Vaultéa – Setup Instructions

## Prerequisites

- Node.js 18+
- MySQL 8+
- npm or yarn

---

## 1. Clone and Install

```bash
cd Vaultea
```

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

---

## 2. Database Setup

### Create database

```sql
CREATE DATABASE vaultea;
```

### Configure backend

Copy `backend/.env.example` to `backend/.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=vaultea
JWT_SECRET=your-random-secret-key
ENCRYPTION_KEY=0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
PORT=5000
NODE_ENV=development
```

- `ENCRYPTION_KEY`: 32-byte hex for AES-256 (64 hex chars) or 32-char string
- `JWT_SECRET`: Strong random string for production

### Run migrations

```bash
cd backend
npm run db:migrate
```

### Apply triggers (optional)

Triggers use `DELIMITER` and are best run via MySQL client:

```bash
mysql -u root -p vaultea < backend/sql/triggers.sql
```

---

## 3. Frontend Configuration

Copy `frontend/.env.example` to `frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

---

## 4. Run the Application

### Start backend

```bash
cd backend
npm run dev
```

Server runs at `http://localhost:5000`.

### Start frontend

```bash
cd frontend
npm run dev
```

App runs at `http://localhost:5173`.

---

## 5. First Run

1. Open `http://localhost:5173`
2. Watch the brand intro (3 seconds)
3. Register a new account
4. Use the dashboard to access all modules

---

## 6. Production Build

### Backend

```bash
cd backend
NODE_ENV=production npm start
```

### Frontend

```bash
cd frontend
npm run build
```

Serve the `dist` folder with nginx, Apache, or a static host.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| DB connection failed | Check MySQL is running, credentials in `.env` |
| CORS errors | Ensure `FRONTEND_URL` in backend matches frontend origin |
| 401 on API calls | Token expired or missing; log in again |
| Triggers not applied | Run `triggers.sql` manually with mysql client |
