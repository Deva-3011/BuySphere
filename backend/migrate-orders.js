/**
 * Database Migration Script
 * Adds shipping and payment fields to orders table
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

async function migrateOrdersTable() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'buysphere'
    });

    console.log('✅ Connected to database');
    console.log('🔄 Running migrations...\n');

    const migrations = [
      { name: 'shipping_address', query: 'ALTER TABLE orders ADD COLUMN shipping_address TEXT' },
      { name: 'shipping_city', query: 'ALTER TABLE orders ADD COLUMN shipping_city VARCHAR(100)' },
      { name: 'shipping_state', query: 'ALTER TABLE orders ADD COLUMN shipping_state VARCHAR(100)' },
      { name: 'shipping_zip', query: 'ALTER TABLE orders ADD COLUMN shipping_zip VARCHAR(20)' },
      { name: 'phone', query: 'ALTER TABLE orders ADD COLUMN phone VARCHAR(20)' },
      { name: 'payment_method', query: 'ALTER TABLE orders ADD COLUMN payment_method VARCHAR(50) DEFAULT "cod"' }
    ];

    for (const migration of migrations) {
      try {
        await connection.query(migration.query);
        console.log(`✅ Added column: ${migration.name}`);
      } catch (error) {
        if (error.code === 'ER_DUP_FIELDNAME') {
          console.log(`✓  Column already exists: ${migration.name}`);
        } else {
          console.error(`❌ Error adding ${migration.name}:`, error.message);
        }
      }
    }

    console.log('\n✅ Migration completed successfully!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

migrateOrdersTable();
