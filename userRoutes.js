const express = require('express');
const router = express.Router();
const User = require('../models/userModel');

// إنشاء مستخدم جديد (تسجيل)
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const user = new User({ name, email, password });
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// تسجيل الدخول
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if(user) res.json(user);
    else res.status(401).json({ message: 'بيانات الدخول غير صحيحة | Invalid credentials' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
