/**
 * Run Admin Migration
 * Adds role and payment_status columns to database
 */

const db = require('./config/db');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const runMigration = async () => {
  try {
    console.log('🔄 Running admin panel migration...');

    // Add role column to users table
    try {
      await db.query(`
        ALTER TABLE users 
        ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user' AFTER password_hash
      `);
      console.log('✅ Added role column to users table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('⚠️  Role column already exists');
      } else {
        throw err;
      }
    }

    // Add index for role
    try {
      await db.query('ALTER TABLE users ADD INDEX idx_role (role)');
      console.log('✅ Added index for role column');
    } catch (err) {
      if (err.code === 'ER_DUP_KEYNAME') {
        console.log('⚠️  Role index already exists');
      } else {
        throw err;
      }
    }

    // Add payment_status column to orders table
    try {
      await db.query(`
        ALTER TABLE orders 
        ADD COLUMN payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending' AFTER status
      `);
      console.log('✅ Added payment_status column to orders table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('⚠️  Payment_status column already exists');
      } else {
        throw err;
      }
    }

    // Add updated_at column to orders table
    try {
      await db.query(`
        ALTER TABLE orders 
        ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at
      `);
      console.log('✅ Added updated_at column to orders table');
    } catch (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('⚠️  Updated_at column already exists');
      } else {
        throw err;
      }
    }

    // Update orders status enum
    try {
      await db.query(`
        ALTER TABLE orders 
        MODIFY COLUMN status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending'
      `);
      console.log('✅ Updated order status enum values');
    } catch (err) {
      console.log('⚠️  Could not update status enum:', err.message);
    }

    console.log('');
    console.log('✅ Migration completed successfully!');
    console.log('');
    console.log('You can now run: node create-admin-user.js');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

runMigration();
