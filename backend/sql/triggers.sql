-- Vaultéa Triggers
-- Run via: mysql -u root -p vaultea < triggers.sql

USE vaultea_db;

DROP TRIGGER IF EXISTS trg_audit_user_changes;
DROP TRIGGER IF EXISTS trg_audit_profile_changes;
DROP TRIGGER IF EXISTS trg_before_expense_insert;
DROP TRIGGER IF EXISTS trg_after_diary_insert;
DROP TRIGGER IF EXISTS trg_after_diary_update;

DELIMITER //

CREATE TRIGGER trg_audit_user_changes
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
  IF OLD.email != NEW.email OR OLD.role != NEW.role OR OLD.two_fa_enabled != NEW.two_fa_enabled THEN
    INSERT INTO audit_logs (user_id, action, table_name, record_id, old_values, new_values)
    VALUES (
      NEW.id,
      'UPDATE',
      'users',
      NEW.id,
      JSON_OBJECT('email', OLD.email, 'role', OLD.role, 'two_fa_enabled', OLD.two_fa_enabled),
      JSON_OBJECT('email', NEW.email, 'role', NEW.role, 'two_fa_enabled', NEW.two_fa_enabled)
    );
  END IF;
END//

CREATE TRIGGER trg_audit_profile_changes
AFTER UPDATE ON profiles
FOR EACH ROW
BEGIN
  INSERT INTO audit_logs (user_id, action, table_name, record_id, old_values, new_values)
  VALUES (
    NEW.user_id,
    'UPDATE',
    'profiles',
    NEW.id,
    JSON_OBJECT('full_name', OLD.full_name, 'cgpa', OLD.cgpa, 'college', OLD.college),
    JSON_OBJECT('full_name', NEW.full_name, 'cgpa', NEW.cgpa, 'college', NEW.college)
  );
END//

CREATE TRIGGER trg_before_expense_insert
BEFORE INSERT ON expenses
FOR EACH ROW
BEGIN
  DECLARE total_expenses DECIMAL(12,2) DEFAULT 0;
  DECLARE salary_amount DECIMAL(12,2) DEFAULT 0;

  IF NEW.salary_id IS NOT NULL THEN
    SELECT COALESCE(SUM(amount), 0) INTO total_expenses
    FROM expenses
    WHERE salary_id = NEW.salary_id;

    SELECT amount INTO salary_amount
    FROM salary_records
    WHERE id = NEW.salary_id;

    IF (total_expenses + NEW.amount) > salary_amount THEN
      SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Expense exceeds monthly salary';
    END IF;
  END IF;
END//

CREATE TRIGGER trg_after_diary_insert
BEFORE INSERT ON diary_entries
FOR EACH ROW
BEGIN
  SET NEW.word_count = LENGTH(TRIM(NEW.content)) - LENGTH(REPLACE(TRIM(NEW.content), ' ', '')) + 1;
  IF NEW.word_count < 1 THEN
    SET NEW.word_count = 0;
  END IF;
END//

CREATE TRIGGER trg_after_diary_update
BEFORE UPDATE ON diary_entries
FOR EACH ROW
BEGIN
  SET NEW.word_count = LENGTH(TRIM(NEW.content)) - LENGTH(REPLACE(TRIM(NEW.content), ' ', '')) + 1;
  IF NEW.word_count < 1 THEN
    SET NEW.word_count = 0;
  END IF;
END//

DELIMITER ;
show tables;