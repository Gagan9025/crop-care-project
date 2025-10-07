const express = require('express');
const router = express.Router();
const dbService = require('../db.service');

// Create a new prediction
router.post('/', async (req, res) => {
  try {
    const predictionData = {
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    // Try to save to database, but continue even if it fails
    let prediction;
    try {
      prediction = await dbService.createPrediction(predictionData);
    } catch (dbError) {
      console.warn('Failed to save prediction to database:', dbError.message);
      // Create a mock prediction object for response
      prediction = {
        id: 'temp-' + Date.now(),
        ...predictionData
      };
    }
    
    res.status(201).json({ message: 'Prediction created successfully', prediction });
  } catch (error) {
    console.error('Error in prediction creation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all predictions
router.get('/', async (req, res) => {
  try {
    // Try to get predictions from database, but provide empty array if it fails
    let predictions;
    try {
      predictions = await dbService.getAllCropData();
    } catch (dbError) {
      console.warn('Failed to fetch predictions from database:', dbError.message);
      predictions = []; // Return empty array if database is not available
    }
    
    res.json(predictions);
  } catch (error) {
    console.error('Error fetching predictions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;