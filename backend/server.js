const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import routes
const authRoutes = require('./src/routes/auth.routes');
const historyRoutes = require('./src/routes/history.routes');
const predictRoutes = require('./src/routes/predict.routes');
const aiRoutes = require('./src/routes/ai.routes');
const identifyRoutes = require('./src/routes/identify.routes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5001; // Changed from 5000 to 5001

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Firebase Admin SDK with service account
// You'll need to add your Firebase service account key as a JSON file
let firebaseInitialized = false;
try {
  const admin = require('firebase-admin');
  const serviceAccount = require('./serviceAccountKey.json');
  
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL
  });
  
  console.log('Firebase Admin initialized successfully');
  firebaseInitialized = true;
} catch (error) {
  console.log('Firebase Admin initialization failed:', error.message);
  console.log('Firebase features will be disabled');
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/predict', predictRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/identify', identifyRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'Saravana Crop Project Backend with Firebase',
    firebaseInitialized: firebaseInitialized
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    firebaseInitialized: firebaseInitialized
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check endpoint: http://localhost:${PORT}/health`);
});