/**
 * Fix Broken Product Images
 * Updates specific products that have non-loading images
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixBrokenImages() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'buysphere'
    });

    console.log('✅ Connected to database');

    // Fix specific products with working image URLs
    const imageUpdates = [
      { name: 'Canon EOS R6 Mark II', url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500' },
      { name: 'Massage Gun', url: 'https://images.unsplash.com/photo-1621348705829-f5c7d76d3c2d?w=500' },
      { name: 'Hammock', url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500' },
      { name: 'Solar Lights', url: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?w=500' },
      { name: 'Bird Feeder', url: 'https://images.unsplash.com/photo-1614532537239-d6075bc4c4c9?w=500' },
      { name: 'Watering Can', url: 'https://images.unsplash.com/photo-1615671524827-c1fe3973b648?w=500' },
      { name: 'Air Fryer', url: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?w=500' },
      { name: 'Stand Mixer', url: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=500' },
      { name: 'Instant Pot', url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500' },
      { name: 'Cookware Set', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500' },
      { name: 'Notebook Set', url: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500' },
      { name: 'Exercise Bike', url: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=500' },
      { name: 'Tennis Racket', url: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=500' },
      { name: 'Dollhouse', url: 'https://images.unsplash.com/photo-1558557583-d6d3e281d5f8?w=500' },
      { name: 'Action Figures Set', url: 'https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=500' }
    ];

    // Update each product with working image
    let updated = 0;
    for (const item of imageUpdates) {
      const [result] = await connection.query(
        'UPDATE products SET image_url = ? WHERE name = ?',
        [item.url, item.name]
      );
      if (result.affectedRows > 0) {
        console.log(`✅ Fixed: ${item.name}`);
        updated++;
      } else {
        console.log(`⚠️  Not found: ${item.name}`);
      }
    }

    console.log(`\n🎉 Fixed ${updated} product images!`);
    
  } catch (error) {
    console.error('❌ Update failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

fixBrokenImages();
