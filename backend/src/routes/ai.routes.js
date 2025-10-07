const express = require('express');
const router = express.Router();
const aiChatbotService = require('../ai-chatbot.service');
const dbService = require('../db.service');

// Get crop analysis from AI
router.post('/crop-analysis', async (req, res) => {
  try {
    const { cropData, service, userId } = req.body;
    
    let analysis;
    switch (service) {
      case 'openai':
        analysis = await aiChatbotService.getCropAnalysisOpenAI(cropData, userId);
        break;
      case 'huggingface':
        analysis = await aiChatbotService.getCropAnalysisHuggingFace(cropData, userId);
        break;
      default:
        analysis = await aiChatbotService.getCropAnalysisOpenAI(cropData, userId);
    }
    
    res.json({
      success: true,
      message: 'Crop analysis completed successfully',
      data: analysis,
      service: service || 'openai'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get pest and disease analysis
router.post('/pest-disease', async (req, res) => {
  try {
    const { imageData, userId } = req.body;
    
    const analysis = await aiChatbotService.getPestDiseaseAnalysis(imageData, userId);
    
    res.json({
      success: true,
      message: 'Pest and disease analysis completed',
      data: analysis
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get weather recommendations
router.post('/weather-recommendations', async (req, res) => {
  try {
    const { weatherData, userId } = req.body;
    
    const recommendations = await aiChatbotService.getWeatherRecommendations(weatherData, userId);
    
    res.json({
      success: true,
      message: 'Weather recommendations generated',
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get crop-specific advice
router.post('/crop-advice', async (req, res) => {
  try {
    const { cropType, growthStage, issues, userId } = req.body;
    
    const advice = await aiChatbotService.getCropAdvice(cropType, growthStage, issues, userId);
    
    res.json({
      success: true,
      message: 'Crop advice generated',
      data: advice
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get analysis history for a user
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Get all AI analyses for the user
    const analyses = await dbService.getUserAIAnalyses(userId);
    
    res.json({
      success: true,
      data: analyses
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

module.exports = router;