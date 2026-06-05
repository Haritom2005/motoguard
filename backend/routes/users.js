const express = require('express');
const User = require('../models/User');
const Mechanic = require('../models/Mechanic');

const router = express.Router();

router.get('/all', async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    const mechanics = await Mechanic.find({}, '-password');
    
    // Temporarily attach mock locations for the map if they don't exist
    const baseLat = 28.7041;
    const baseLng = 77.1025;

    const formattedUsers = users.map((u, i) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      lat: baseLat + (Math.random() - 0.5) * 0.05,
      lng: baseLng + (Math.random() - 0.5) * 0.05,
    }));

    const formattedMechanics = mechanics.map((m, i) => ({
      _id: m._id,
      name: m.name,
      email: m.email,
      role: m.role,
      lat: baseLat + (Math.random() - 0.5) * 0.05,
      lng: baseLng + (Math.random() - 0.5) * 0.05,
    }));

    res.json([...formattedUsers, ...formattedMechanics]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
