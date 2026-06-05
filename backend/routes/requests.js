const express = require('express');
const Request = require('../models/Request');

const router = express.Router();

// Create Request Route
router.post('/create', async (req, res) => {
  try {
    const { userId, problemType, location } = req.body;
    
    // Validate request
    if (!userId || !problemType || !location) {
      return res.status(400).json({ error: 'Please provide all required fields' });
    }

    const newRequest = new Request({
      userId,
      problemType,
      location
    });

    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error creating request' });
  }
});

module.exports = router;
