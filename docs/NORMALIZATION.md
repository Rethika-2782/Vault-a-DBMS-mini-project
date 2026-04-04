# Vaultéa – Database Normalization (3NF)

## First Normal Form (1NF)

**Rules:** Atomic values, no repeating groups, unique rows.

### Implementation

- All attributes contain atomic (indivisible) values
- No multi-valued attributes (e.g., no comma-separated lists)
- Each table has a primary key
- No duplicate rows

**Example:** `expenses` stores one amount per row; `expense_categories` is a separate lookup table instead of embedding category names in expenses.

---

## Second Normal Form (2NF)

**Rules:** 1NF + no partial dependencies (all non-key attributes depend on the full primary key).

### Implementation

- All tables use single-column or composite primary keys
- No non-key attribute depends on only part of a composite key

**Example:** In `expenses`, `category_id` depends on the full PK `id`; we do not have a composite key like (user_id, date) where some attributes might depend only on user_id.

---

## Third Normal Form (3NF)

**Rules:** 2NF + no transitive dependencies (no non-key attribute depends on another non-key attribute).

### Implementation

- **expense_categories** is a separate table: Category name is not stored in `expenses`; we store `category_id` and look up the name. This avoids transitive dependency (expense → category_id → category_name).
- **profiles** is separate from **users**: Profile attributes (college, cgpa) depend on user_id, not on other profile attributes.
- **salary_records** is separate: Monthly salary is not embedded in expenses; we link via `salary_id` to avoid redundancy.

### Tables in 3NF

| Table | Normalization Notes |
|-------|---------------------|
| users | No transitive deps |
| profiles | Depends only on user_id |
| expense_categories | Lookup table, no deps |
| salary_records | Depends on user_id, month, year |
| expenses | Depends on id; category_id references lookup |
| diary_entries | Depends on user_id |
| bank_vaults | Depends on user_id |
| contacts | Depends on user_id |
| login_history | Depends on user_id |
| audit_logs | Depends on user_id |
| otp_codes | Depends on user_id |

---

## Summary

The Vaultéa schema satisfies 1NF, 2NF, and 3NF by:

1. Using atomic values and primary keys (1NF)
2. Ensuring full functional dependency on primary keys (2NF)
3. Extracting lookup tables (e.g., expense_categories) and avoiding transitive dependencies (3NF)
