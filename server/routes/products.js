const express = require('express');
const { pool } = require('../config/database');
const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const [products] = await pool.execute('SELECT id, name, description, price, stock, created_at FROM products ORDER BY name');
    
    res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const [products] = await pool.execute(
      'SELECT id, name, description, price, stock, created_at FROM products WHERE id = ?',
      [parseInt(req.params.id)]
    );
    
    if (products.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(products[0]);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
