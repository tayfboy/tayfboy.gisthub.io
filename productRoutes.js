const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');

// GET جميع المنتجات
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST إضافة منتج جديد
router.post('/', async (req, res) => {
  const { nameAr, nameEn, price, descriptionAr, descriptionEn } = req.body;
  const product = new Product({ nameAr, nameEn, price, descriptionAr, descriptionEn });
  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
