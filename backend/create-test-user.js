/**
 * Create Test User Script
 * Creates a test user for development
 */

const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function createTestUser() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'buysphere'
    });

    console.log('✅ Connected to database');

    // Hash password
    const email = 'test@buysphere.com';
    const password = 'test123';
    const name = 'Test User';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert test user
    await connection.query(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    console.log('\n✅ Test user created successfully!');
    console.log('   Email: test@buysphere.com');
    console.log('   Password: test123');
    
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      console.log('\n⚠️  Test user already exists!');
      console.log('   Email: test@buysphere.com');
      console.log('   Password: test123');
    } else {
      console.error('❌ Error:', error.message);
      process.exit(1);
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

createTestUser();
