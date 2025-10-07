# Saravana Crop Project - Backend

This is the backend for the Saravana Crop Project, built with Node.js, Express, and Firebase.

## Features

- User authentication (registration and login)
- Crop prediction data storage
- Prediction history tracking
- AI Chatbot integration for crop analysis
- RESTful API endpoints

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Create a Firebase project and download the service account key JSON file
3. Rename the file to `serviceAccountKey.json` and place it in the backend root directory
4. Update the `.env` file with your Firebase configuration and AI service API keys
5. Start the server:
   ```
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login with existing credentials

### Predictions
- `POST /api/predict` - Create a new prediction
- `GET /api/predict` - Get all predictions

### History
- `GET /api/history/:userId` - Get prediction history for a user
- `GET /api/history/prediction/:predictionId` - Get a specific prediction by ID

### AI Chatbot
- `POST /api/ai/crop-analysis` - Get AI analysis for crop data
- `POST /api/ai/pest-disease` - Get pest and disease analysis
- `POST /api/ai/weather-recommendations` - Get weather-based recommendations
- `POST /api/ai/crop-advice` - Get crop-specific advice
- `GET /api/ai/history/:userId` - Get AI analysis history for a user

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
PORT=5000
FIREBASE_DATABASE_URL=https://your-project-id-default-rtdb.firebaseio.com
FIREBASE_PROJECT_ID=your-project-id

# AI Service Configuration (optional but recommended)
OPENAI_API_KEY=your_openai_api_key_here
HUGGINGFACE_API_KEY=your_huggingface_api_key_here
```

## Dependencies

- express: Web framework
- cors: Cross-Origin Resource Sharing
- firebase-admin: Firebase Admin SDK
- dotenv: Environment variable loader
- openai: OpenAI API client
- axios: HTTP client for external API calls