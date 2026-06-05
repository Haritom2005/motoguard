const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Mechanic = require('../models/Mechanic');

const router = express.Router();

// Register Route
router.post('/register', async (req, res) => {
  try {
    const { role, password, email, ...rest } = req.body;
    
    // Check if user/mechanic already exists
    let existing;
    if (role === 'mechanic') {
      existing = await Mechanic.findOne({ email });
    } else {
      existing = await User.findOne({ email });
    }
    if (existing) return res.status(400).json({ error: 'Email already exists' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create record
    let newUser;
    if (role === 'mechanic') {
      newUser = new Mechanic({ email, ...rest, password: hashedPassword, role });
    } else {
      newUser = new User({ email, ...rest, password: hashedPassword, role: 'user' });
    }

    await newUser.save();
    
    // Generate token
    const token = jwt.sign({ id: newUser._id, role: newUser.role }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(201).json({ token, user: { id: newUser._id, name: newUser.name, role: newUser.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Login Route
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Find record by role
    let user;
    if (role === 'mechanic') {
      user = await Mechanic.findOne({ email });
    } else {
      user = await User.findOne({ email });
    }

    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    // Generate token
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.json({ token, user: { id: user._id, name: user.name, role: user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

module.exports = router;
