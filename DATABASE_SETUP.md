# MySQL Database Setup for Mini Shop (XAMPP)

## 🎯 Quick Setup Guide

### Step 1: Install XAMPP
1. Download XAMPP from https://www.apachefriends.org/
2. Install XAMPP (Apache + MySQL + phpMyAdmin)
3. Start XAMPP Control Panel

### Step 2: Start MySQL Server
1. In XAMPP Control Panel, click "Start" next to MySQL
2. Wait for the MySQL service to turn green
3. Optionally start Apache for phpMyAdmin web interface

### Step 3: Create Database (Two Methods)

#### Method A: Using phpMyAdmin (Recommended)
1. Open your browser and go to: `http://localhost/phpmyadmin`
2. Click on "New" in the left sidebar
3. Enter database name: `mini_shop_db`
4. Click "Create"
5. Click on the "mini_shop_db" database
6. Click the "Import" tab
7. Choose the file: `database/setup.sql`
8. Click "Go" to import

#### Method B: Using MySQL Command Line
1. Open Command Prompt / Terminal
2. Navigate to XAMPP MySQL bin directory:
   ```bash
   cd C:\xampp\mysql\bin
   ```
3. Login to MySQL:
   ```bash
   mysql -u root -p
   ```
4. Run the setup script:
   ```bash
   source C:\Users\user\Mini-shop\database\setup.sql
   ```
5. Type `exit` to leave MySQL

### Step 4: Verify Database Setup
1. In phpMyAdmin, select `mini_shop_db`
2. You should see these tables:
   - `users` - User accounts
   - `products` - Product catalog
   - `orders` - Order records
   - `order_items` - Order line items

3. Click on `products` table to verify sample data:
   - Laptop ($999.99)
   - Smartphone ($699.99)
   - Headphones ($199.99)
   - Smartwatch ($299.99)
   - Tablet ($449.99)

### Step 5: Start the Application
1. Make sure MySQL is running in XAMPP
2. Run the startup script: `start.bat`
3. Or manually start:
   ```bash
   # Backend
   cd server
   npm install
   npm start

   # Frontend (new terminal)
   cd client
   npm start
   ```

## 🔧 Database Configuration

The application is configured to connect to:
- **Host**: localhost
- **User**: root
- **Password**: (empty)
- **Database**: mini_shop_db

You can modify these settings in `server/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=mini_shop_db
```

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(255),
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

## 🚀 Testing the Database Connection

Once the server starts, you should see:
```
✅ Database connected successfully
✅ Database tables initialized successfully
🚀 Server running on port 5000
📊 Database: mini_shop_db (MySQL)
🔗 API: http://localhost:5000/api
```

## 🔍 Troubleshooting

### Common Issues:

1. **"Access denied for user 'root'@'localhost'"**
   - Make sure MySQL password in `.env` matches your XAMPP MySQL password
   - Default XAMPP MySQL has no password

2. **"Can't connect to MySQL server"**
   - Make sure MySQL is running in XAMPP Control Panel
   - Check that MySQL is on port 3306 (default)

3. **"Database doesn't exist"**
   - Run the database setup script again
   - Verify database name in phpMyAdmin

4. **"Table doesn't exist"**
   - Make sure you ran the setup script completely
   - Check tables in phpMyAdmin

### Reset Database:
If you need to reset the database:
1. Drop the database in phpMyAdmin
2. Re-run the setup script
3. Or run: `DROP DATABASE mini_shop_db;` then re-create

## 🎉 Success!

Your Mini Shop now uses a real MySQL database! Your data will persist even after restarting the server.

**Benefits of MySQL Database:**
- ✅ Persistent data storage
- ✅ Multiple users can register simultaneously
- ✅ Order history is saved permanently
- ✅ Scalable for production use
- ✅ Proper data relationships and constraints

Happy coding! 🛍️
