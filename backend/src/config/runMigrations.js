import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import sequelize from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function runSqlFile(filename) {
  const filepath = join(__dirname, '..', '..', 'sql', filename);
  const sql = readFileSync(filepath, 'utf8');
  const statements = sql
    .split(';')
    .map(s => s.trim())
    .filter(s => s && !s.startsWith('--') && !s.includes('DELIMITER'));
  for (const stmt of statements) {
    if (stmt.trim()) {
      try {
        await sequelize.query(stmt + ';');
        console.log(`Executed: ${stmt.substring(0, 50)}...`);
      } catch (err) {
        if (!err.message.includes('already exists') && !err.message.includes('Duplicate') && !err.message.includes('Unknown')) {
          console.error('Error:', err.message);
        }
      }
    }
  }
}

async function migrate() {
  try {
    await sequelize.authenticate();
    await sequelize.query('CREATE DATABASE IF NOT EXISTS vaultea;');
    await runSqlFile('schema.sql');
    await runSqlFile('procedures.sql');
    await runSqlFile('views.sql');
    console.log('Schema, procedures, and views applied.');
    console.log('Note: Run triggers.sql manually via mysql client: mysql -u root -p vaultea < sql/triggers.sql');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

migrate();
