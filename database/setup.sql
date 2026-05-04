-- Mini Shop Database Setup Script for XAMPP
-- Run this script in phpMyAdmin or MySQL console

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS mini_shop_db;

-- Use the database
USE mini_shop_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(255),
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert sample products
INSERT INTO products (name, description, price, image, stock) VALUES
('Laptop', 'High-performance laptop for work and gaming', 999.99, 'https://picsum.photos/seed/laptop/300/200.jpg', 10),
('Smartphone', 'Latest smartphone with amazing features', 699.99, 'https://picsum.photos/seed/phone/300/200.jpg', 15),
('Headphones', 'Noise-cancelling wireless headphones', 199.99, 'https://picsum.photos/seed/headphones/300/200.jpg', 25),
('Smartwatch', 'Fitness tracking smartwatch', 299.99, 'https://picsum.photos/seed/watch/300/200.jpg', 8),
('Tablet', 'Portable tablet for entertainment and work', 449.99, 'https://picsum.photos/seed/tablet/300/200.jpg', 12);

-- Show the created tables
SHOW TABLES;

-- Display sample data
SELECT * FROM products;

-- Success message
SELECT 'Mini Shop database setup completed successfully!' as message;
