-- Reset Mini Shop Database
-- WARNING: This will delete all data and recreate the database

-- Drop database if exists
DROP DATABASE IF EXISTS mini_shop_db;

-- Create fresh database
CREATE DATABASE mini_shop_db;

-- Use the database
USE mini_shop_db;

-- Create users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(255),
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create order_items table
CREATE TABLE order_items (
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
('Laptop', 'High-performance laptop for work and gaming', 999.99, 'https://via.placeholder.com/150?text=Laptop', 10),
('Smartphone', 'Latest smartphone with amazing features', 699.99, 'https://via.placeholder.com/150?text=Phone', 15),
('Headphones', 'Noise-cancelling wireless headphones', 199.99, 'https://via.placeholder.com/150?text=Headphones', 25),
('Smartwatch', 'Fitness tracking smartwatch', 299.99, 'https://via.placeholder.com/150?text=Watch', 8),
('Tablet', 'Portable tablet for entertainment and work', 449.99, 'https://via.placeholder.com/150?text=Tablet', 12);

-- Show confirmation
SELECT 'Mini Shop database reset completed successfully!' as message;
SELECT COUNT(*) as product_count FROM products;
SHOW TABLES;
