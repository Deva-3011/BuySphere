-- Admin Panel Migration
-- Adds role and payment_status fields for admin functionality
-- Created: March 8, 2026

-- Add role column to users table (if not exists)
ALTER TABLE users 
ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user' AFTER password_hash;

-- Add index for role
ALTER TABLE users ADD INDEX idx_role (role);

-- Add payment_status column to orders table (if not exists)
ALTER TABLE orders 
ADD COLUMN payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending' AFTER status;

-- Add updated_at column to orders table (if not exists)
ALTER TABLE orders 
ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Update existing orders to have default payment status
UPDATE orders SET payment_status = 'pending' WHERE payment_status IS NULL;

-- Update existing status values to match new enum
ALTER TABLE orders 
MODIFY COLUMN status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending';
