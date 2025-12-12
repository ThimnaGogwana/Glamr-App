const express = require('express');
const router = express.Router();

// GET /api/products
router.get('/', async (req, res) => {
  try {
    // Return a list of available product tags
    const products = ['Top', 'Bottom', 'Shoes', 'Accessories', 'Dress', 'Jacket', 'Pants', 'Skirt', 'Hat', 'Bag'];
    res.json(products);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ message: err.message || 'Server error' });
  }
});

module.exports = router;
