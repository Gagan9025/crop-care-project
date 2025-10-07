const express = require('express');
const router = express.Router();
const dbService = require('../db.service');

// Get all prediction history (for frontend compatibility)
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

// Get prediction history for a user
router.get('/predictions/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Try to get predictions from database, but provide empty array if it fails
    let predictions;
    try {
      predictions = await dbService.getUserPredictions(userId);
    } catch (dbError) {
      console.warn('Failed to fetch user predictions from database:', dbError.message);
      predictions = []; // Return empty array if database is not available
    }
    
    res.json(predictions);
  } catch (error) {
    console.error('Error fetching user predictions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get AI analysis history for a user
router.get('/ai-analyses/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Try to get analyses from database, but provide empty array if it fails
    let analyses;
    try {
      analyses = await dbService.getUserAIAnalyses(userId);
    } catch (dbError) {
      console.warn('Failed to fetch user AI analyses from database:', dbError.message);
      analyses = []; // Return empty array if database is not available
    }
    
    res.json(analyses);
  } catch (error) {
    console.error('Error fetching user AI analyses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;