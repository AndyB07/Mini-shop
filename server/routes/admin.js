const express = require('express');
const { adminMiddleware } = require('../middleware/authMiddleware');
const { pool } = require('../config/database');
const router = express.Router();

// Get all users (admin only)
router.get('/users', adminMiddleware, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new product (admin only)
router.post('/products', adminMiddleware, async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const { name, description, price, stock } = req.body;

    if (!name || !price || !stock) {
      return res.status(400).json({ message: 'Name, price, and stock are required' });
    }

    const [result] = await connection.execute(
      'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
      [name, description, price, stock]
    );

    await connection.commit();
    
    res.status(201).json({
      message: 'Product created successfully',
      product: { id: result.insertId, name, description, price, stock }
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error' });
  } finally {
    connection.release();
  }
});

// Update product (admin only)
router.put('/products/:id', adminMiddleware, async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const { name, description, price, stock } = req.body;
    const productId = parseInt(req.params.id);

    const [existingProduct] = await connection.execute(
      'SELECT * FROM products WHERE id = ?',
      [productId]
    );

    if (existingProduct.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const [result] = await connection.execute(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ? WHERE id = ?',
      [name, description, price, stock, productId]
    );

    await connection.commit();
    
    res.json({
      message: 'Product updated successfully',
      product: { id: productId, name, description, price, stock }
    });
  } catch (error) {
    await connection.rollback();
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error' });
  } finally {
    connection.release();
  }
});

// Delete product (admin only)
router.delete('/products/:id', adminMiddleware, async (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    const [existingProduct] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [productId]
    );

    if (existingProduct.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await pool.execute('DELETE FROM products WHERE id = ?', [productId]);

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all orders (admin only)
router.get('/orders', adminMiddleware, async (req, res) => {
  try {
    // Simple query to get orders with user info
    const [orders] = await pool.execute(`
      SELECT o.id, o.user_id, o.total_amount, o.status, o.created_at, u.username
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `);
    
    res.json(orders);
  } catch (error) {
    console.error('Get admin orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status (admin only)
router.put('/orders/:id/status', adminMiddleware, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const { status } = req.body;
    const allowedStatus = ['pending', 'processing', 'shipped', 'delivered'];

    if (!orderId || isNaN(orderId)) {
      return res.status(400).json({ message: 'Invalid order ID' });
    }

    if (!status || !allowedStatus.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const [existingOrder] = await pool.execute(
      'SELECT id FROM orders WHERE id = ?',
      [orderId]
    );

    if (existingOrder.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await pool.execute(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );

    res.json({ message: 'Order status updated successfully', status, orderId });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get dashboard stats (admin only)
router.get('/stats', adminMiddleware, async (req, res) => {
  try {
    const [userStats] = await pool.execute('SELECT COUNT(*) as totalUsers FROM users');
    const [productStats] = await pool.execute('SELECT COUNT(*) as totalProducts FROM products');
    const [orderStats] = await pool.execute('SELECT COUNT(*) as totalOrders, SUM(total_amount) as totalRevenue FROM orders');
    const [stockStats] = await pool.execute('SELECT SUM(stock) as totalStock FROM products');

    res.json({
      users: userStats[0].totalUsers,
      products: productStats[0].totalProducts,
      orders: orderStats[0].totalOrders,
      revenue: orderStats[0].totalRevenue || 0,
      stock: stockStats[0].totalStock || 0
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status (admin only)
router.put('/orders/:id/status', adminMiddleware, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const { status } = req.body;
    const allowedStatus = ['pending', 'processing', 'shipped', 'delivered'];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const [existingOrder] = await pool.execute(
      'SELECT id FROM orders WHERE id = ?',
      [orderId]
    );

    if (existingOrder.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await pool.execute(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );

    res.json({ message: 'Order status updated successfully', orderId, status });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
