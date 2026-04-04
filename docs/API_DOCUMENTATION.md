# Vaultéa – API Documentation

Base URL: `http://localhost:5000/api`

All authenticated endpoints require: `Authorization: Bearer <token>`

---

## Auth

### POST /auth/register

Register a new user.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "secret123",
  "fullName": "John Doe",
  "studentId": "STU001",
  "college": "ABC College",
  "cgpa": 8.5,
  "notes": "Optional"
}
```

**Response:** `{ token, user: { id, email, role } }`

---

### POST /auth/login

Login.

**Body:** `{ "email", "password", "otp" }` (otp required if 2FA enabled)

**Response:** `{ token, user }` or `{ requiresOtp: true, tempToken }` when 2FA is on.

---

### POST /auth/forgot-password

Request password reset OTP.

**Body:** `{ "email" }`

**Response:** `{ message, tempToken, otp? }` (otp in development only)

---

### POST /auth/verify-otp

Verify OTP (2FA or forgot password).

**Body:** `{ "tempToken", "otp", "newPassword?" }`

**Response:** `{ token, user }`

---

## Profile

### GET /profile

Get current user's profile.

**Response:** Profile object

### PUT /profile

Update profile.

**Body:** `{ full_name?, student_id?, college?, cgpa?, notes? }`

---

## Diary

### GET /diary

List diary entries. Query: `page`, `limit`, `search`, `mood`

**Response:** `{ entries, total, page, limit }`

### POST /diary

Create entry. **Body:** `{ content, mood? }`

### GET /diary/:id

Get single entry.

### PUT /diary/:id

Update entry. **Body:** `{ content?, mood? }`

### DELETE /diary/:id

Delete entry.

---

## Bank Vault

### GET /bank-vault

List vault records (decrypted for display).

### POST /bank-vault

Create record. **Body:** `{ bank_name?, account_number?, ifsc?, card_number?, pin?, cvv? }`

### GET /bank-vault/:id

Get single record.

### PUT /bank-vault/:id

Update record.

### DELETE /bank-vault/:id

Delete record.

---

## Expenses

### GET /expenses/categories

List expense categories.

### GET /expenses/salary

List salary records.

### POST /expenses/salary

Add salary. **Body:** `{ month, year, amount }`

### GET /expenses

List expenses. Query: `month`, `year`, `categoryId`

### POST /expenses

Add expense. **Body:** `{ category_id, amount, date, description?, salary_id? }`

### PUT /expenses/:id

Update expense.

### DELETE /expenses/:id

Delete expense.

---

## Contacts

### GET /contacts

List contacts.

### POST /contacts

Create. **Body:** `{ name, phone?, email?, relationship?, is_emergency? }`

### GET /contacts/:id

Get contact.

### PUT /contacts/:id

Update contact.

### DELETE /contacts/:id

Delete contact.

---

## Analytics

### GET /analytics/dashboard-stats

**Response:** `{ profileCount, diaryCount, bankVaultCount, expenseCount, contactCount }`

### GET /analytics/expense-trends

Query: `months` (default 6)

### GET /analytics/mood-distribution

Mood counts from diary.

### GET /analytics/savings

Query: `month`, `year`

**Response:** `{ salary, expenses, savings, savingsPercentage }`

### GET /analytics/login-activity

Query: `limit`

---

## Security

### POST /security/change-password

**Body:** `{ currentPassword, newPassword }`

### GET /security/2fa

**Response:** `{ twoFaEnabled }`

### POST /security/2fa/enable

Enable 2FA.

### POST /security/2fa/disable

Disable 2FA.

### GET /security/sessions

List login sessions.

### POST /security/logout-all

Clear all sessions.
