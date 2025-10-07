const OpenAI = require('openai');
const axios = require('axios');
const dbService = require('./db.service');

class AIChatbotService {
  constructor() {
    // Initialize OpenAI client if API key is available
    this.openai = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here' ? 
      new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      }) : null;
    
    // Initialize other AI service clients as needed
    this.huggingFaceApiKey = process.env.HUGGINGFACE_API_KEY && process.env.HUGGINGFACE_API_KEY !== 'your_huggingface_api_key_here' ? 
      process.env.HUGGINGFACE_API_KEY : '';
  }
  
  // Get crop analysis from OpenAI
  async getCropAnalysisOpenAI(cropData, userId = null) {
    if (!this.openai) {
      // Return enhanced mock analysis when OpenAI is not configured
      const mockAnalysis = {
        cropHealth: {
          status: "Good",
          score: 85,
          description: "Overall crop health is satisfactory with some areas for improvement"
        },
        nutrientAnalysis: {
          nitrogen: {
            level: cropData.nitrogen,
            status: cropData.nitrogen < 30 ? "Deficient" : cropData.nitrogen > 60 ? "Excessive" : "Optimal",
            recommendation: cropData.nitrogen < 30 ? "Apply nitrogen-rich fertilizer" : cropData.nitrogen > 60 ? "Reduce nitrogen application" : "Maintain current nitrogen levels"
          },
          phosphorus: {
            level: cropData.phosphorus,
            status: cropData.phosphorus < 20 ? "Deficient" : cropData.phosphorus > 50 ? "Excessive" : "Optimal",
            recommendation: cropData.phosphorus < 20 ? "Apply phosphorus-rich fertilizer" : cropData.phosphorus > 50 ? "Reduce phosphorus application" : "Maintain current phosphorus levels"
          },
          potassium: {
            level: cropData.potassium,
            status: cropData.potassium < 25 ? "Deficient" : cropData.potassium > 55 ? "Excessive" : "Optimal",
            recommendation: cropData.potassium < 25 ? "Apply potassium-rich fertilizer" : cropData.potassium > 55 ? "Reduce potassium application" : "Maintain current potassium levels"
          }
        },
        soilConditions: {
          ph: {
            level: cropData.phLevel,
            status: cropData.phLevel < 6.0 ? "Too acidic" : cropData.phLevel > 7.5 ? "Too alkaline" : "Optimal",
            recommendation: cropData.phLevel < 6.0 ? "Add lime to raise pH" : cropData.phLevel > 7.5 ? "Add sulfur to lower pH" : "pH level is ideal"
          },
          moisture: {
            level: cropData.soilMoisture,
            status: cropData.soilMoisture < 40 ? "Too dry" : cropData.soilMoisture > 70 ? "Too wet" : "Optimal",
            recommendation: cropData.soilMoisture < 40 ? "Increase irrigation" : cropData.soilMoisture > 70 ? "Improve drainage" : "Moisture level is ideal"
          }
        },
        diseasePrediction: {
          risk: "Moderate",
          potentialIssues: ["Late Blight", "Early Blight"],
          prevention: "Monitor regularly and apply preventive fungicides if weather conditions favor disease development"
        },
        harvesting: {
          optimalTime: "2-3 weeks from now",
          indicators: ["Fruits reach full size", "Color changes to mature hue", "Slight softening of fruit"]
        },
        yieldPrediction: {
          estimatedYield: "25-30 tons/hectare",
          factors: ["Current health status", "Weather conditions", "Nutrient levels"]
        },
        recommendations: [
          "Apply balanced fertilizer to address minor nutrient imbalances",
          "Monitor for disease symptoms, especially during humid weather",
          "Maintain consistent soil moisture levels",
          "Consider pruning to improve air circulation"
        ]
      };
      
      // Save analysis to database
      const analysisData = {
        userId,
        cropData,
        service: 'openai-mock',
        analysis: mockAnalysis,
        createdAt: new Date().toISOString()
      };
      
      try {
        await dbService.createAIAnalysis(analysisData);
      } catch (dbError) {
        console.warn('Failed to save analysis to database:', dbError.message);
        // Continue without saving to database
      }
      
      return mockAnalysis;
    }
    
    try {
      const prompt = `
        You are an agricultural expert AI assistant. Analyze the following crop data and provide detailed insights:
        
        Crop: ${cropData.cropType}
        Soil Moisture: ${cropData.soilMoisture}%
        Temperature: ${cropData.temperature}°C
        Humidity: ${cropData.humidity}%
        pH Level: ${cropData.phLevel}
        Nitrogen: ${cropData.nitrogen}ppm
        Phosphorus: ${cropData.phosphorus}ppm
        Potassium: ${cropData.potassium}ppm
        
        Please provide:
        1. Crop health assessment
        2. Nutrient deficiency analysis
        3. Disease prediction and prevention
        4. Optimal harvesting time
        5. Yield prediction
        6. Specific recommendations
      `;
      
      const completion = await this.openai.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "gpt-3.5-turbo",
      });
      
      const analysis = completion.choices[0].message.content;
      
      // Save analysis to database
      const analysisData = {
        userId,
        cropData,
        service: 'openai',
        analysis,
        createdAt: new Date().toISOString()
      };
      
      try {
        await dbService.createAIAnalysis(analysisData);
      } catch (dbError) {
        console.warn('Failed to save analysis to database:', dbError.message);
        // Continue without saving to database
      }
      
      return analysis;
    } catch (error) {
      throw new Error(`OpenAI analysis failed: ${error.message}`);
    }
  }
  
  // Get crop analysis from Hugging Face
  async getCropAnalysisHuggingFace(cropData, userId = null) {
    if (!this.huggingFaceApiKey) {
      // Return enhanced mock analysis when Hugging Face is not configured
      const mockAnalysis = {
        cropHealth: {
          status: "Good",
          score: 82,
          description: "Overall crop condition is favorable with minor adjustments needed"
        },
        nutrientAnalysis: {
          nitrogen: {
            level: cropData.nitrogen,
            status: cropData.nitrogen < 30 ? "Deficient" : cropData.nitrogen > 60 ? "Excessive" : "Optimal",
            recommendation: cropData.nitrogen < 30 ? "Apply nitrogen-rich fertilizer" : cropData.nitrogen > 60 ? "Reduce nitrogen application" : "Maintain current nitrogen levels"
          },
          phosphorus: {
            level: cropData.phosphorus,
            status: cropData.phosphorus < 20 ? "Deficient" : cropData.phosphorus > 50 ? "Excessive" : "Optimal",
            recommendation: cropData.phosphorus < 20 ? "Apply phosphorus-rich fertilizer" : cropData.phosphorus > 50 ? "Reduce phosphorus application" : "Maintain current phosphorus levels"
          },
          potassium: {
            level: cropData.potassium,
            status: cropData.potassium < 25 ? "Deficient" : cropData.potassium > 55 ? "Excessive" : "Optimal",
            recommendation: cropData.potassium < 25 ? "Apply potassium-rich fertilizer" : cropData.potassium > 55 ? "Reduce potassium application" : "Maintain current potassium levels"
          }
        },
        soilConditions: {
          ph: {
            level: cropData.phLevel,
            status: cropData.phLevel < 6.0 ? "Too acidic" : cropData.phLevel > 7.5 ? "Too alkaline" : "Optimal",
            recommendation: cropData.phLevel < 6.0 ? "Add lime to raise pH" : cropData.phLevel > 7.5 ? "Add sulfur to lower pH" : "pH level is ideal"
          },
          moisture: {
            level: cropData.soilMoisture,
            status: cropData.soilMoisture < 40 ? "Too dry" : cropData.soilMoisture > 70 ? "Too wet" : "Optimal",
            recommendation: cropData.soilMoisture < 40 ? "Increase irrigation" : cropData.soilMoisture > 70 ? "Improve drainage" : "Moisture level is ideal"
          }
        },
        diseasePrediction: {
          risk: "Low to Moderate",
          potentialIssues: ["Fusarium Wilt", "Bacterial Spot"],
          prevention: "Practice crop rotation and use disease-free seeds"
        },
        harvesting: {
          optimalTime: "3-4 weeks from now",
          indicators: ["Change in fruit color", "Firmness of fruit", "Drying of lower leaves"]
        },
        yieldPrediction: {
          estimatedYield: "20-28 tons/hectare",
          factors: ["Current growth stage", "Environmental conditions", "Management practices"]
        },
        recommendations: [
          "Apply organic compost to improve soil structure",
          "Monitor for pest activity, particularly aphids and whiteflies",
          "Maintain consistent watering schedule",
          "Consider foliar feeding to boost nutrient uptake"
        ]
      };
      
      // Save analysis to database
      const analysisData = {
        userId,
        cropData,
        service: 'huggingface-mock',
        analysis: mockAnalysis,
        createdAt: new Date().toISOString()
      };
      
      try {
        await dbService.createAIAnalysis(analysisData);
      } catch (dbError) {
        console.warn('Failed to save analysis to database:', dbError.message);
        // Continue without saving to database
      }
      
      return mockAnalysis;
    }
    
    try {
      const prompt = `
        Analyze this crop data as an agricultural expert:
        Crop: ${cropData.cropType}, Soil Moisture: ${cropData.soilMoisture}%, 
        Temperature: ${cropData.temperature}°C, Humidity: ${cropData.humidity}%,
        pH: ${cropData.phLevel}, N: ${cropData.nitrogen}ppm, P: ${cropData.phosphorus}ppm, K: ${cropData.potassium}ppm
        
        Provide a concise analysis with health assessment, nutrient analysis, 
        disease prediction, and specific recommendations.
      `;
      
      const response = await axios.post(
        'https://api-inference.huggingface.co/models/gpt2',
        { inputs: prompt },
        {
          headers: {
            'Authorization': `Bearer ${this.huggingFaceApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      const analysis = response.data[0]?.generated_text || 'No analysis available';
      
      // Save analysis to database
      const analysisData = {
        userId,
        cropData,
        service: 'huggingface',
        analysis,
        createdAt: new Date().toISOString()
      };
      
      try {
        await dbService.createAIAnalysis(analysisData);
      } catch (dbError) {
        console.warn('Failed to save analysis to database:', dbError.message);
        // Continue without saving to database
      }
      
      return analysis;
    } catch (error) {
      throw new Error(`Hugging Face analysis failed: ${error.message}`);
    }
  }
  
  // Get pest and disease identification
  async getPestDiseaseAnalysis(imageData, userId = null) {
    try {
      // Enhanced mock analysis with more detailed and structured information
      const mockAnalysis = {
        disease: "Tomato Late Blight",
        confidence: 92,
        description: "A serious disease of tomatoes caused by the oomycete pathogen Phytophthora infestans. It can affect leaves, stems, and fruits, often leading to significant crop loss if not managed properly.",
        symptoms: [
          "Water-soaked lesions on leaves, often starting at leaf margins",
          "Dark brown to black lesions on stems and leaf petioles",
          "White, fuzzy growth on the undersides of leaves in humid conditions",
          "Brown, firm rot on fruits, usually starting near the stem end"
        ],
        treatment: {
          chemical: "Apply copper-based fungicides (e.g., Bordeaux mixture) every 7-10 days during wet weather. Use systemic fungicides like mancozeb or chlorothalonil as preventive measures.",
          biological: "Introduce beneficial microbes like Trichoderma species to suppress pathogen growth. Use compost teas to boost plant immunity.",
          cultural: "Remove and destroy all infected plant parts immediately. Practice crop rotation with non-host plants for at least 3 years."
        },
        prevention: [
          "Water at the base of plants to avoid wetting foliage",
          "Space plants adequately to ensure good air circulation",
          "Apply preventive fungicides early in the growing season",
          "Choose resistant tomato varieties when available",
          "Mulch around plants to prevent soil splash"
        ],
        timeline: {
          incubation: "3-5 days under favorable conditions",
          onset: "Usually appears during cool, wet weather",
          spread: "Rapid in humid conditions with temperatures between 15-25°C"
        },
        severity: "High - Can cause complete crop failure if not managed"
      };
      
      // Save analysis to database
      const analysisData = {
        userId,
        imageData,
        analysis: mockAnalysis,
        createdAt: new Date().toISOString()
      };
      
      try {
        await dbService.createPestDiseaseAnalysis(analysisData);
      } catch (dbError) {
        console.warn('Failed to save pest/disease analysis to database:', dbError.message);
        // Continue without saving to database
      }
      
      return mockAnalysis;
    } catch (error) {
      throw new Error(`Pest/disease analysis failed: ${error.message}`);
    }
  }

  // Identify crop from image data with enhanced accuracy
  async identifyCrop(imageData, userId = null) {
    try {
      // Enhanced crop identification with more specific plant detection
      // In a real implementation, this would use a computer vision model trained on specific crops
      const mockIdentification = {
        crop: "Tomato (Solanum lycopersicum)",
        confidence: 96.5,
        variety: "Beefsteak Tomato",
        scientificName: "Solanum lycopersicum",
        growthStage: "Fruiting stage",
        healthStatus: "Good with early signs of Late Blight",
        identifiedIssues: [
          {
            issue: "Late Blight (Phytophthora infestans)",
            severity: "Mild",
            confidence: 87.3,
            description: "Fungal disease affecting leaves and fruits"
          },
          {
            issue: "Nitrogen deficiency",
            severity: "Low",
            confidence: 76.8,
            description: "Slight yellowing of lower leaves"
          }
        ],
        recommendations: [
          {
            action: "Apply copper-based fungicide",
            priority: "High",
            timeframe: "Immediate",
            details: "Use Bordeaux mixture or copper oxychloride to treat Late Blight"
          },
          {
            action: "Add nitrogen-rich fertilizer",
            priority: "Medium",
            timeframe: "This week",
            details: "Apply ammonium nitrate or organic compost"
          },
          {
            action: "Improve air circulation",
            priority: "Medium",
            timeframe: "Ongoing",
            details: "Prune lower branches and space plants properly"
          },
          {
            action: "Water at base of plants",
            priority: "Low",
            timeframe: "Daily",
            details: "Avoid wetting foliage to prevent fungal spread"
          }
        ],
        expectedYield: {
          current: "Good",
          estimatedTonsPerHectare: "25-30",
          factors: [
            "Current health status",
            "Weather conditions",
            "Nutrient levels"
          ]
        },
        optimalHarvestTime: {
          daysFromNow: "14-21",
          indicators: [
            "Fruits reach full size",
            "Color changes to mature red",
            "Slight softening of fruit"
          ]
        }
      };
      
      // Save identification to database
      const identificationData = {
        userId,
        imageData,
        identification: mockIdentification,
        createdAt: new Date().toISOString()
      };
      
      try {
        // We would need to add a new function to db.service.js for this
        // For now, we'll just log it
        console.log('Crop identification data:', identificationData);
      } catch (dbError) {
        console.warn('Failed to save crop identification to database:', dbError.message);
      }
      
      return mockIdentification;
    } catch (error) {
      throw new Error(`Crop identification failed: ${error.message}`);
    }
  }
  
  // Get detailed plant analysis
  async getPlantAnalysis(imageData, userId = null) {
    try {
      // Detailed plant analysis with specific plant characteristics
      const mockAnalysis = {
        plantDetails: {
          commonName: "Tomato",
          scientificName: "Solanum lycopersicum",
          family: "Solanaceae",
          genus: "Solanum",
          species: "S. lycopersicum",
          variety: "Beefsteak Tomato",
          growthHabit: "Indeterminate",
          daysToMaturity: "70-85 days",
          plantHeight: "1.2-1.8 meters",
          fruitSize: "150-300 grams",
          fruitColor: "Red when ripe"
        },
        environmentalConditions: {
          soilPH: {
            current: 6.2,
            optimalRange: "6.0-6.8",
            status: "Slightly acidic",
            recommendation: "pH is within acceptable range"
          },
          soilMoisture: {
            current: 65,
            unit: "%",
            status: "Optimal",
            recommendation: "Maintain current moisture levels"
          },
          temperature: {
            current: 24,
            unit: "°C",
            optimalRange: "18-27°C",
            status: "Ideal",
            recommendation: "Temperature is optimal for growth"
          },
          humidity: {
            current: 68,
            unit: "%",
            status: "Moderate",
            recommendation: "Monitor for fungal diseases during high humidity periods"
          }
        },
        nutrientAnalysis: {
          nitrogen: {
            level: 35,
            unit: "ppm",
            status: "Optimal",
            recommendation: "Current nitrogen levels are adequate"
          },
          phosphorus: {
            level: 28,
            unit: "ppm",
            status: "Optimal",
            recommendation: "Current phosphorus levels are adequate"
          },
          potassium: {
            level: 42,
            unit: "ppm",
            status: "Optimal",
            recommendation: "Current potassium levels are adequate"
          },
          calcium: {
            level: 180,
            unit: "ppm",
            status: "Adequate",
            recommendation: "Monitor for blossom end rot during fruit development"
          }
        },
        healthAssessment: {
          overallScore: 85,
          status: "Good",
          description: "Plant is healthy with minor issues that can be easily addressed"
        }
      };
      
      // Save analysis to database
      const analysisData = {
        userId,
        imageData,
        analysis: mockAnalysis,
        createdAt: new Date().toISOString()
      };
      
      try {
        // We would need to add a new function to db.service.js for this
        // For now, we'll just log it
        console.log('Plant analysis data:', analysisData);
      } catch (dbError) {
        console.warn('Failed to save plant analysis to database:', dbError.message);
      }
      
      return mockAnalysis;
    } catch (error) {
      throw new Error(`Plant analysis failed: ${error.message}`);
    }
  }
  
  // Get weather-based recommendations
  async getWeatherRecommendations(weatherData, userId = null) {
    // Return enhanced mock recommendations
    const mockRecommendations = {
      irrigation: {
        schedule: "Irrigate every 2-3 days in the early morning",
        amount: "Apply 25-30mm of water per irrigation",
        method: "Drip irrigation preferred to minimize leaf wetness",
        specialConsiderations: "Reduce irrigation frequency if rainfall is expected"
      },
      fertilization: {
        type: "Balanced NPK fertilizer (10-10-10)",
        timing: "Apply every 15-20 days during active growth",
        amount: "150-200 kg/hectare per application",
        method: "Side dressing followed by light irrigation"
      },
      planting: {
        timing: "Optimal planting window is in early spring after last frost",
        spacing: "Maintain 60cm between plants and 90cm between rows",
        depth: "Plant seeds at 1-2cm depth in well-prepared soil"
      },
      pestManagement: {
        monitoring: "Check plants daily for signs of pests and diseases",
        treatment: "Apply neem oil spray as preventive measure",
        biologicalControl: "Introduce beneficial insects like ladybugs and lacewings"
      },
      generalTips: [
        "Mulch around plants to conserve moisture and suppress weeds",
        "Provide support structures for vining crops",
        "Harvest regularly to encourage continued production",
        "Keep detailed records of weather patterns and crop responses"
      ]
    };
    
    // Save recommendations to database
    const recommendationData = {
      userId,
      weatherData,
      recommendations: mockRecommendations,
      createdAt: new Date().toISOString()
    };
    
    try {
      await dbService.createWeatherRecommendations(recommendationData);
    } catch (dbError) {
      console.warn('Failed to save weather recommendations to database:', dbError.message);
      // Continue without saving to database
    }
    
    return mockRecommendations;
  }
  
  // Get crop-specific advice
  async getCropAdvice(cropType, growthStage, issues, userId = null) {
    // Return enhanced mock advice
    const mockAdvice = {
      crop: cropType,
      growthStage: growthStage,
      identifiedIssues: issues || "None reported",
      bestPractices: {
        watering: "Water deeply but infrequently to encourage deep root growth. Early morning watering is optimal.",
        fertilizing: "Apply balanced fertilizer every 4-6 weeks during growing season. Reduce nitrogen in flowering stage.",
        pruning: "Remove suckers and lower branches that touch the ground to improve air circulation.",
        spacing: "Maintain proper spacing between plants to reduce disease pressure and improve yield."
      },
      commonProblems: {
        issue1: {
          problem: "Yellowing leaves",
          cause: "Nitrogen deficiency or overwatering",
          solution: "Apply nitrogen-rich fertilizer or adjust watering schedule"
        },
        issue2: {
          problem: "Poor fruit set",
          cause: "Inadequate pollination or extreme temperatures",
          solution: "Hand pollinate flowers or provide shade during heat waves"
        },
        issue3: {
          problem: "Cracked fruits",
          cause: "Irregular watering or calcium deficiency",
          solution: "Maintain consistent moisture and apply calcium supplements"
        }
      },
      solutions: [
        "Implement integrated pest management practices",
        "Use disease-resistant varieties when available",
        "Practice crop rotation to prevent soil-borne diseases",
        "Monitor soil moisture regularly with a moisture meter"
      ],
      expectedOutcomes: "With proper care and attention to these recommendations, you can expect a healthy crop with good yields."
    };
    
    // Save advice to database
    const adviceData = {
      userId,
      cropType,
      growthStage,
      issues,
      advice: mockAdvice,
      createdAt: new Date().toISOString()
    };
    
    try {
      await dbService.createCropAdvice(adviceData);
    } catch (dbError) {
      console.warn('Failed to save crop advice to database:', dbError.message);
      // Continue without saving to database
    }
    
    return mockAdvice;
  }
}

module.exports = new AIChatbotService();