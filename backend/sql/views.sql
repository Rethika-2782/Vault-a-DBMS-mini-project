-- Vaultéa Views
USE vaultea_db;

DROP VIEW IF EXISTS vw_user_profiles;
DROP VIEW IF EXISTS vw_expense_summary;
DROP VIEW IF EXISTS vw_login_activity;

CREATE VIEW vw_user_profiles AS
SELECT
  u.id AS user_id,
  u.email,
  u.role,
  u.two_fa_enabled,
  u.created_at AS user_created_at,
  p.id AS profile_id,
  p.full_name,
  p.student_id,
  p.college,
  p.cgpa,
  p.notes,
  p.profile_image
FROM users u
LEFT JOIN profiles p ON p.user_id = u.id;

CREATE VIEW vw_expense_summary AS
SELECT
  e.id,
  e.user_id,
  e.amount,
  e.date,
  e.description,
  ec.name AS category_name,
  ec.id AS category_id
FROM expenses e
JOIN expense_categories ec ON ec.id = e.category_id;

CREATE VIEW vw_login_activity AS
SELECT
  lh.id,
  lh.user_id,
  u.email,
  lh.ip_address,
  lh.user_agent,
  lh.login_at
FROM login_history lh
JOIN users u ON u.id = lh.user_id
ORDER BY lh.login_at DESC;
