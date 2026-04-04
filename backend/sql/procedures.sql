-- Vaultéa Stored Procedures
USE vaultea_db;

DROP PROCEDURE IF EXISTS sp_get_user_dashboard_stats;
DROP PROCEDURE IF EXISTS sp_get_monthly_expense_summary;
DROP PROCEDURE IF EXISTS sp_calculate_savings;
DROP PROCEDURE IF EXISTS sp_cleanup_expired_otp;

DELIMITER //

CREATE PROCEDURE sp_get_user_dashboard_stats(IN p_user_id INT)
BEGIN
  SELECT
    (SELECT COUNT(*) FROM profiles WHERE user_id = p_user_id) AS profile_count,
    (SELECT COUNT(*) FROM diary_entries WHERE user_id = p_user_id) AS diary_count,
    (SELECT COUNT(*) FROM bank_vaults WHERE user_id = p_user_id) AS bank_vault_count,
    (SELECT COUNT(*) FROM expenses WHERE user_id = p_user_id) AS expense_count,
    (SELECT COUNT(*) FROM contacts WHERE user_id = p_user_id) AS contact_count;
END//

CREATE PROCEDURE sp_get_monthly_expense_summary(IN p_user_id INT, IN p_month INT, IN p_year INT)
BEGIN
  SELECT ec.name AS category_name, COALESCE(SUM(e.amount), 0) AS total_amount
  FROM expense_categories ec
  LEFT JOIN expenses e ON e.category_id = ec.id AND e.user_id = p_user_id
    AND MONTH(e.date) = p_month AND YEAR(e.date) = p_year
  GROUP BY ec.id, ec.name
  HAVING total_amount > 0
  ORDER BY total_amount DESC;
END//

CREATE PROCEDURE sp_calculate_savings(IN p_user_id INT, IN p_month INT, IN p_year INT)
BEGIN
  DECLARE v_salary DECIMAL(12,2) DEFAULT 0;
  DECLARE v_expenses DECIMAL(12,2) DEFAULT 0;

  SELECT COALESCE(amount, 0) INTO v_salary
  FROM salary_records
  WHERE user_id = p_user_id AND month = p_month AND year = p_year
  LIMIT 1;

  SELECT COALESCE(SUM(amount), 0) INTO v_expenses
  FROM expenses
  WHERE user_id = p_user_id AND MONTH(date) = p_month AND YEAR(date) = p_year;

  SELECT v_salary AS salary, v_expenses AS expenses, (v_salary - v_expenses) AS savings;
END//

CREATE PROCEDURE sp_cleanup_expired_otp()
BEGIN
  DELETE FROM otp_codes WHERE expires_at < NOW() OR used = TRUE;
  SELECT ROW_COUNT() AS deleted_count;
END//

DELIMITER ;
show tables;

