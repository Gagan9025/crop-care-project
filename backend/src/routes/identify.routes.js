const express = require('express');
const router = express.Router();
const aiChatbotService = require('../ai-chatbot.service');
const dbService = require('../db.service');

// Identify crop from image with enhanced accuracy
router.post('/crop', async (req, res) => {
  try {
    const { imageData, userId } = req.body;
    
    // First identify the crop with enhanced accuracy
    const identification = await aiChatbotService.identifyCrop(imageData, userId);
    
    // Get detailed plant analysis
    const plantAnalysis = await aiChatbotService.getPlantAnalysis(imageData, userId);
    
    // Then get pest/disease analysis for the identified crop
    const analysis = await aiChatbotService.getPestDiseaseAnalysis(imageData, userId);
    
    // Combine results
    const result = {
      identification,
      plantAnalysis,
      analysis
    };
    
    res.json({
      success: true,
      message: 'Crop identification and detailed analysis completed',
      data: result
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get detailed plant information
router.post('/plant-details', async (req, res) => {
  try {
    const { imageData, userId } = req.body;
    
    // Get detailed plant analysis
    const plantAnalysis = await aiChatbotService.getPlantAnalysis(imageData, userId);
    
    res.json({
      success: true,
      message: 'Detailed plant analysis completed',
      data: plantAnalysis
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get identification history for a user
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // This would retrieve identification history from the database
    // For now, returning empty array in mock implementation
    const history = [];
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

module.exports = router;