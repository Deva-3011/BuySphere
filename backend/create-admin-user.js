/**
 * Create Admin User Script
 * Creates an admin user with encrypted password
 * Run: node create-admin-user.js
 */

const bcrypt = require('bcrypt');
const db = require('./config/db');
require('dotenv').config();

const createAdminUser = async () => {
  try {
    const adminEmail = 'admin@buysphere.com';
    const adminPassword = 'Admin@123';
    const adminName = 'Admin';

    // Check if admin already exists
    const [existingUsers] = await db.query(
      'SELECT id, email, role FROM users WHERE email = ?',
      [adminEmail]
    );

    if (existingUsers.length > 0) {
      // Update to admin if exists
      await db.query(
        'UPDATE users SET role = ? WHERE email = ?',
        ['admin', adminEmail]
      );
      console.log('✅ Admin role granted to existing user:', adminEmail);
    } else {
      // Create new admin user
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      
      await db.query(
        'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
        [adminName, adminEmail, hashedPassword, 'admin']
      );
      
      console.log('✅ Admin user created successfully!');
      console.log('📧 Email:', adminEmail);
      console.log('🔑 Password:', adminPassword);
      console.log('⚠️  Please change the password after first login!');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

createAdminUser();
