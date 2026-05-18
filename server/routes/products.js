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

// Search products by query, price range, and stock availability
router.get('/search', async (req, res) => {
  try {
    const { q, minPrice, maxPrice, inStock } = req.query;
    let sql = 'SELECT id, name, description, price, stock, created_at FROM products WHERE 1=1';
    const params = [];

    if (q) {
      sql += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${q}%`, `%${q}%`);
    }

    if (minPrice) {
      const min = parseFloat(minPrice);
      if (Number.isNaN(min)) {
        return res.status(400).json({ message: 'Invalid minPrice value' });
      }
      sql += ' AND price >= ?';
      params.push(min);
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (Number.isNaN(max)) {
        return res.status(400).json({ message: 'Invalid maxPrice value' });
      }
      sql += ' AND price <= ?';
      params.push(max);
    }

    if (inStock === 'true') {
      sql += ' AND stock > 0';
    }

    sql += ' ORDER BY name';

    const [products] = await pool.execute(sql, params);
    res.json(products);
  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get product count
router.get('/count', async (req, res) => {
  try {
    const [result] = await pool.execute('SELECT COUNT(*) AS totalProducts FROM products');
    res.json({ totalProducts: result[0].totalProducts });
  } catch (error) {
    console.error('Product count error:', error);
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
