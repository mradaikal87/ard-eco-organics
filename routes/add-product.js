// routes/add-product.js
const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const Product = require('../models/Product');

// POST - Add a new product
router.post('/add-product', upload.single('ProductImage'), async (req, res) => {
  try {
    const product = new Product({
      ...req.body,
      ProductImage: req.file?.path.replace(/\\/g, '/') || ''
    });

    await product.save();
    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
});

// GET - Fetch all products
router.get('/add-product', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json([]);
  }
});

// DELETE - Delete a product by ID
router.delete('/add-product/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (deleted) {
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false, error: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
});

module.exports = router;
