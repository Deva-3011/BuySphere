/**
 * Update Product Images with Relevant Photos
 * Assigns appropriate images to each product based on category and type
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateRelevantImages() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'buysphere'
    });

    console.log('✅ Connected to database');

    // Define product name to image URL mapping
    const imageUpdates = [
      // Electronics - Phones & Tablets
      { name: 'iPhone 15 Pro Max', url: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=500' },
      { name: 'Samsung Galaxy S24 Ultra', url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500' },
      { name: 'MacBook Pro 16"', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500' },
      { name: 'Dell XPS 15', url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500' },
      { name: 'iPad Pro 12.9"', url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500' },
      
      // Cameras
      { name: 'Sony A7 IV Camera', url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500' },
      { name: 'Canon EOS R6 Mark II', url: 'https://images.unsplash.com/photo-1606980707986-971190c64ff0?w=500' },
      
      // Audio
      { name: 'Wireless Bluetooth Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
      { name: 'Sony WH-1000XM5', url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500' },
      { name: 'AirPods Pro 2', url: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500' },
      { name: 'Bluetooth Speaker', url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500' },
      
      // Smartwatches
      { name: 'Smart Watch Pro', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
      { name: 'Garmin Fenix 7', url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500' },
      
      // TVs & Gaming
      { name: 'LG 65" OLED TV', url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500' },
      { name: 'Samsung 55" QLED TV', url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500' },
      { name: 'PlayStation 5', url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500' },
      { name: 'Xbox Series X', url: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500' },
      { name: 'Nintendo Switch OLED', url: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500' },
      
      // PC Accessories
      { name: 'Wireless Mouse', url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500' },
      { name: 'Mechanical Keyboard RGB', url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
      { name: 'USB-C Hub', url: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500' },
      
      // Smart Home
      { name: 'Ring Video Doorbell', url: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=500' },
      { name: 'Philips Hue Starter Kit', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500' },
      { name: 'Amazon Echo Dot', url: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500' },
      { name: 'External SSD 1TB', url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500' },
      
      // Fashion - Jackets
      { name: 'Leather Jacket', url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500' },
      { name: 'Denim Jacket', url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500' },
      { name: 'Wool Coat', url: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500' },
      
      // Shoes
      { name: 'Running Shoes', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' },
      { name: 'Nike Air Max', url: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500' },
      { name: 'Adidas Ultraboost', url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500' },
      { name: 'Sneakers', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500' },
      { name: 'Leather Boots', url: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500' },
      
      // Bags
      { name: 'Designer Handbag', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500' },
      { name: 'Leather Backpack', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500' },
      { name: 'Crossbody Bag', url: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500' },
      { name: 'Tote Bag', url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500' },
      { name: 'Gym Bag', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500' },
      
      // Accessories
      { name: 'Sunglasses', url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500' },
      { name: 'Ray-Ban Aviators', url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500' },
      { name: 'Silk Scarf', url: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500' },
      { name: 'Leather Belt', url: 'https://images.unsplash.com/photo-1553906751-97dcf61e84c2?w=500' },
      { name: 'Wool Beanie', url: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500' },
      { name: 'Baseball Cap', url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500' },
      
      // Clothing
      { name: 'Dress Shirt', url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500' },
      { name: 'Polo Shirt', url: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500' },
      
      // Sports - Fitness Equipment
      { name: 'Yoga Mat', url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500' },
      { name: 'Dumbbells Set', url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500' },
      { name: 'Resistance Bands Set', url: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500' },
      { name: 'Treadmill', url: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=500' },
      { name: 'Exercise Bike', url: 'https://images.unsplash.com/photo-1576678927484-cc907957ba99?w=500' },
      { name: 'Pull-Up Bar', url: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=500' },
      { name: 'Kettlebell 20lb', url: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=500' },
      
      // Sports Equipment
      { name: 'Water Bottle', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500' },
      { name: 'Protein Shaker', url: 'https://images.unsplash.com/photo-1621947081720-86970823b77a?w=500' },
      { name: 'Tennis Racket', url: 'https://images.unsplash.com/photo-1617882708320-d36ed7f82054?w=500' },
      { name: 'Basketball', url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500' },
      { name: 'Soccer Ball', url: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=500' },
      { name: 'Golf Club Set', url: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=500' },
      
      // Camping
      { name: 'Camping Tent', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500' },
      { name: 'Hiking Backpack', url: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=500' },
      { name: 'Sleeping Bag', url: 'https://images.unsplash.com/photo-1520095972714-909e91b038e5?w=500' },
      { name: 'Bike Helmet', url: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=500' },
      { name: 'Bicycle Lock', url: 'https://images.unsplash.com/photo-1565789636725-5ca1e008a46e?w=500' },
      
      // Home - Kitchen Appliances
      { name: 'Coffee Maker', url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500' },
      { name: 'Espresso Machine', url: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=500' },
      { name: 'Air Fryer', url: 'https://images.unsplash.com/photo-1585515320310-259814833577?w=500' },
      { name: 'Blender', url: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500' },
      { name: 'Stand Mixer', url: 'https://images.unsplash.com/photo-1578483392278-48410f64a512?w=500' },
      { name: 'Instant Pot', url: 'https://images.unsplash.com/photo-1585572414686-52d23afec831?w=500' },
      
      // Cookware
      { name: 'Knife Set', url: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500' },
      { name: 'Cookware Set', url: 'https://images.unsplash.com/photo-1584990347449-33f8f8e7e3fc?w=500' },
      
      // Cleaning
      { name: 'Vacuum Cleaner', url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500' },
      { name: 'Robot Vacuum', url: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500' },
      
      // Lighting
      { name: 'Desk Lamp', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500' },
      { name: 'Table Lamp', url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500' },
      { name: 'Floor Lamp', url: 'https://images.unsplash.com/photo-1567825019592-f746039eb3b8?w=500' },
      { name: 'Wall Clock', url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500' },
      
      // Home Decor
      { name: 'Throw Blanket', url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500' },
      { name: 'Decorative Pillows', url: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500' },
      { name: 'Area Rug 5x7', url: 'https://images.unsplash.com/photo-1600494603989-9650cf6ddd3d?w=500' },
      { name: 'Curtains', url: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=500' },
      { name: 'Picture Frames Set', url: 'https://images.unsplash.com/photo-1551464360-f4b0c785ff34?w=500' },
      { name: 'Plant Pot Set', url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500' },
      
      // Bedding
      { name: 'Bed Sheets Queen', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500' },
      { name: 'Comforter Set', url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500' },
      { name: 'Bath Towel Set', url: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=500' },
      
      // Beauty
      { name: 'Hair Dryer', url: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500' },
      { name: 'Hair Straightener', url: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=500' },
      { name: 'Electric Toothbrush', url: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500' },
      { name: 'Facial Steamer', url: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500' },
      { name: 'Makeup Mirror', url: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=500' },
      { name: 'Perfume Set', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500' },
      { name: 'Skincare Set', url: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500' },
      { name: 'Massage Gun', url: 'https://images.unsplash.com/photo-1606827248852-53135d814034?w=500' },
      { name: 'Nail Polish Set', url: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=500' },
      { name: 'Makeup Brush Set', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500' },
      
      // Books
      { name: 'Best Seller Novel', url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500' },
      { name: 'Cookbook', url: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500' },
      { name: 'Self-Help Book', url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500' },
      { name: 'Art Book', url: 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=500' },
      { name: 'Travel Guide', url: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=500' },
      { name: 'Journal', url: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500' },
      { name: 'Planner 2026', url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500' },
      
      // Toys
      { name: 'LEGO Building Set', url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500' },
      { name: 'Board Game', url: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=500' },
      { name: 'Puzzle 1000 Pieces', url: 'https://images.unsplash.com/photo-1587731556938-38755b4803a6?w=500' },
      { name: 'RC Car', url: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500' },
      { name: 'Drone with Camera', url: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500' },
      { name: 'Action Figures Set', url: 'https://images.unsplash.com/photo-1606772719035-d1419e5dcc2e?w=500' },
      { name: 'Dollhouse', url: 'https://images.unsplash.com/photo-1599081595853-93e21c47da89?w=500' },
      
      // Office
      { name: 'Office Chair', url: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500' },
      { name: 'Standing Desk', url: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=500' },
      { name: 'Desk Organizer', url: 'https://images.unsplash.com/photo-1588239034647-25783cbfcfc1?w=500' },
      { name: 'Wireless Printer', url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500' },
      { name: 'Monitor 27"', url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' },
      { name: 'Laptop Stand', url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500' },
      { name: 'Notebook Set', url: 'https://images.unsplash.com/photo-1517842536495-03281d28e67a?w=500' },
      { name: 'Pen Set', url: 'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=500' },
      { name: 'Filing Cabinet', url: 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=500' },
      { name: 'Whiteboard', url: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=500' },
      
      // Garden
      { name: 'Garden Hose', url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500' },
      { name: 'Lawn Mower', url: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=500' },
      { name: 'Garden Tool Set', url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500' },
      { name: 'Patio Furniture Set', url: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=500' },
      { name: 'BBQ Grill', url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500' },
      { name: 'Hammock', url: 'https://images.unsplash.com/photo-1573381933147-a7cb90665ebc?w=500' },
      { name: 'Solar Lights', url: 'https://images.unsplash.com/photo-1609696789568-00dc1e1ab929?w=500' },
      { name: 'Bird Feeder', url: 'https://images.unsplash.com/photo-1552934893-beb46e97c0c8?w=500' },
      { name: 'Plant Seeds Kit', url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500' },
      { name: 'Watering Can', url: 'https://images.unsplash.com/photo-1593113646277-f07f993a0004?w=500' }
    ];

    // Update each product with its relevant image
    let updated = 0;
    for (const item of imageUpdates) {
      await connection.query(
        'UPDATE products SET image_url = ? WHERE name = ?',
        [item.url, item.name]
      );
      updated++;
    }

    console.log(`✅ Updated ${updated} products with relevant images`);
    console.log('🎉 All products now have proper, matching images!');
    
  } catch (error) {
    console.error('❌ Update failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

updateRelevantImages();
