/**
 * Update Product Images Script
 * Updates all product images with reliable placeholder images
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateImages() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'buysphere'
    });

    console.log('✅ Connected to database');

    // Update all product images to use reliable Lorem Picsum service
    const [result] = await connection.query(
      `UPDATE products SET image_url = CONCAT('https://picsum.photos/seed/', id, '/500/500') WHERE id > 0`
    );

    console.log(`✅ Updated ${result.affectedRows} product images`);
    console.log('🎉 All products now have working placeholder images!');
    
  } catch (error) {
    console.error('❌ Update failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

updateImages();
