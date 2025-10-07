// Database service for Firebase operations
const firebase = require('./firebase');

class DatabaseService {
  constructor() {
    this.db = firebase.getDb();
  }
  
  // User operations
  async createUser(userData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const user = await firebase.addDocument('users', userData);
      return user;
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  }
  
  async getUserById(userId) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const user = await firebase.getDocumentById('users', userId);
      return user;
    } catch (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }
  }
  
  async getAllUsers() {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const users = await firebase.getDocuments('users');
      return users;
    } catch (error) {
      throw new Error(`Failed to get users: ${error.message}`);
    }
  }
  
  // Crop data operations
  async createCropData(cropData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const crop = await firebase.addDocument('crops', cropData);
      return crop;
    } catch (error) {
      throw new Error(`Failed to create crop data: ${error.message}`);
    }
  }
  
  async getCropDataById(cropId) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const crop = await firebase.getDocumentById('crops', cropId);
      return crop;
    } catch (error) {
      throw new Error(`Failed to get crop data: ${error.message}`);
    }
  }
  
  async getAllCropData() {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const crops = await firebase.getDocuments('crops');
      return crops;
    } catch (error) {
      throw new Error(`Failed to get crop data: ${error.message}`);
    }
  }
  
  // Prediction history operations
  async createPrediction(predictionData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const prediction = await firebase.addDocument('predictions', predictionData);
      return prediction;
    } catch (error) {
      throw new Error(`Failed to create prediction: ${error.message}`);
    }
  }
  
  async getPredictionById(predictionId) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const prediction = await firebase.getDocumentById('predictions', predictionId);
      return prediction;
    } catch (error) {
      throw new Error(`Failed to get prediction: ${error.message}`);
    }
  }
  
  async getUserPredictions(userId) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const snapshot = await this.db.collection('predictions')
        .where('userId', '==', userId)
        .get();
      
      const predictions = [];
      snapshot.forEach(doc => {
        predictions.push({ id: doc.id, ...doc.data() });
      });
      
      return predictions;
    } catch (error) {
      throw new Error(`Failed to get user predictions: ${error.message}`);
    }
  }
  
  // AI Analysis operations
  async createAIAnalysis(analysisData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const analysis = await firebase.addDocument('ai-analyses', analysisData);
      return analysis;
    } catch (error) {
      throw new Error(`Failed to create AI analysis: ${error.message}`);
    }
  }
  
  async getAIAnalysisById(analysisId) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const analysis = await firebase.getDocumentById('ai-analyses', analysisId);
      return analysis;
    } catch (error) {
      throw new Error(`Failed to get AI analysis: ${error.message}`);
    }
  }
  
  async getUserAIAnalyses(userId) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const snapshot = await this.db.collection('ai-analyses')
        .where('userId', '==', userId)
        .get();
      
      const analyses = [];
      snapshot.forEach(doc => {
        analyses.push({ id: doc.id, ...doc.data() });
      });
      
      return analyses;
    } catch (error) {
      throw new Error(`Failed to get user AI analyses: ${error.message}`);
    }
  }
  
  // Pest and Disease Analysis operations
  async createPestDiseaseAnalysis(analysisData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const analysis = await firebase.addDocument('pest-disease-analyses', analysisData);
      return analysis;
    } catch (error) {
      throw new Error(`Failed to create pest/disease analysis: ${error.message}`);
    }
  }
  
  // Weather Recommendations operations
  async createWeatherRecommendations(recommendationsData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const recommendations = await firebase.addDocument('weather-recommendations', recommendationsData);
      return recommendations;
    } catch (error) {
      throw new Error(`Failed to create weather recommendations: ${error.message}`);
    }
  }
  
  // Crop Advice operations
  async createCropAdvice(adviceData) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const advice = await firebase.addDocument('crop-advice', adviceData);
      return advice;
    } catch (error) {
      throw new Error(`Failed to create crop advice: ${error.message}`);
    }
  }
}

module.exports = new DatabaseService();