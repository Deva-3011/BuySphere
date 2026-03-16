/**
 * Database Setup Script
 * Initializes the BuySphere database with schema and seed data
 */

const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  let connection;
  
  try {
    // Connect to MySQL server (without database selection)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true
    });

    console.log('✅ Connected to MySQL server');

    // Create database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'buysphere'}`);
    console.log(`✅ Database '${process.env.DB_NAME || 'buysphere'}' created/verified`);

    // Use the database
    await connection.query(`USE ${process.env.DB_NAME || 'buysphere'}`);

    // Read and execute schema.sql
    const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
    const schemaSQL = await fs.readFile(schemaPath, 'utf8');
    await connection.query(schemaSQL);
    console.log('✅ Database schema created successfully');

    // Read and execute seed.sql
    const seedPath = path.join(__dirname, '..', 'database', 'seed.sql');
    const seedSQL = await fs.readFile(seedPath, 'utf8');
    await connection.query(seedSQL);
    console.log('✅ Database seeded with initial data');

    console.log('\n🎉 Database setup completed successfully!');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();
