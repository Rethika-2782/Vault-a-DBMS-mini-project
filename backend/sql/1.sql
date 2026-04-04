-- 1️⃣ Create database (if not exists)
CREATE DATABASE IF NOT EXISTS vaultea_db;

-- 2️⃣ Drop old users (to avoid hidden conflicts)
DROP USER IF EXISTS 'vaultea_user'@'localhost';
DROP USER IF EXISTS 'vaultea_user'@'127.0.0.1';

-- 3️⃣ Create user for localhost
CREATE USER 'vaultea_user'@'localhost'
IDENTIFIED BY 'Vaisara18327#!';

-- 4️⃣ Create user for 127.0.0.1
CREATE USER 'vaultea_user'@'127.0.0.1'
IDENTIFIED BY 'Vaisara18327#!';

-- 5️⃣ Grant privileges
GRANT ALL PRIVILEGES ON vaultea_db.* 
TO 'vaultea_user'@'localhost';

GRANT ALL PRIVILEGES ON vaultea_db.* 
TO 'vaultea_user'@'127.0.0.1';

-- 6️⃣ Apply changes
FLUSH PRIVILEGES;