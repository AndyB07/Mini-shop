const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const { pool } = require('../config/database');
const router = express.Router();

// Get all orders for a user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT *, DATE_FORMAT(created_at, "%Y-%m-%d %H:%i:%s") as formatted_date FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.userId]
    );
    
    console.log('Raw orders from database:', orders);
    
    // Get items for each order
    const formattedOrders = [];
    for (const order of orders) {
      const [items] = await pool.execute(
        `SELECT oi.*, p.name as product_name 
         FROM order_items oi 
         LEFT JOIN products p ON oi.product_id = p.id 
         WHERE oi.order_id = ?`,
        [order.id]
      );
      
      formattedOrders.push({
        ...order,
        createdAt: order.formatted_date || order.created_at || new Date().toISOString(), // Use formatted_date, fallback to created_at, then current time
        items: items.map(item => ({
          id: item.product_id,
          name: item.product_name,
          price: item.price,
          quantity: item.quantity
        }))
      });
    }
    
    res.json(formattedOrders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new order
router.post('/', authMiddleware, async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const { items, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    // Create order with explicit timestamp
    const [orderResult] = await connection.execute(
      'INSERT INTO orders (user_id, total_amount, status, created_at) VALUES (?, ?, ?, NOW())',
      [req.user.userId, totalAmount, 'pending']
    );

    const orderId = orderResult.insertId;

    // Add order items
    for (const item of items) {
      await connection.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.id, item.quantity, item.price]
      );
    }

    await connection.commit();

    // Get the complete order with items
    const [orderData] = await connection.execute(
      'SELECT * FROM orders WHERE id = ?',
      [orderId]
    );

    const [itemsData] = await connection.execute(
      `SELECT oi.*, p.name as product_name 
       FROM order_items oi 
       LEFT JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = ?`,
      [orderId]
    );

    const formattedOrder = {
      ...orderData[0],
      createdAt: orderData[0].created_at, // Map created_at to createdAt for frontend
      items: itemsData.map(item => ({
        id: item.product_id,
        name: item.product_name,
        price: item.price,
        quantity: item.quantity
      }))
    };

    res.status(201).json({
      message: 'Order created successfully',
      order: formattedOrder
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  } finally {
    connection.release();
  }
});

// Get single order by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [parseInt(req.params.id), req.user.userId]
    );
    
    if (orders.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const order = orders[0];

    // Get items for this order
    const [items] = await pool.execute(
      `SELECT oi.*, p.name as product_name 
       FROM order_items oi 
       LEFT JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = ?`,
      [order.id]
    );

    const formattedOrder = {
      ...order,
      createdAt: order.created_at, // Map created_at to createdAt for frontend
      items: items.map(item => ({
        id: item.product_id,
        name: item.product_name,
        price: item.price,
        quantity: item.quantity
      }))
    };

    res.json(formattedOrder);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
