// Firebase configuration and initialization
const admin = require('firebase-admin');

class FirebaseService {
  constructor() {
    this.db = null;
    this.auth = null;
    
    try {
      // Initialize Firebase Admin SDK
      if (!admin.apps.length) {
        // Check if service account key file exists
        let serviceAccount;
        try {
          serviceAccount = require('../serviceAccountKey.json');
        } catch (e) {
          console.warn('Service account key not found. Firebase will run in limited mode.');
          console.warn('To enable full Firebase features, add your service account key file.');
          // Initialize with default credentials (limited functionality)
          admin.initializeApp({
            databaseURL: process.env.FIREBASE_DATABASE_URL
          });
          this.db = admin.firestore();
          this.auth = admin.auth();
          return;
        }
        
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
          databaseURL: process.env.FIREBASE_DATABASE_URL
        });
        
        this.db = admin.firestore();
        this.auth = admin.auth();
        console.log('Firebase initialized successfully');
      } else {
        this.db = admin.firestore();
        this.auth = admin.auth();
      }
    } catch (error) {
      console.error('Firebase initialization error:', error.message);
      console.error('Firebase features will be disabled');
    }
  }
  
  // Get Firestore database instance
  getDb() {
    return this.db;
  }
  
  // Get Auth instance
  getAuth() {
    return this.auth;
  }
  
  // Example: Add a document to a collection
  async addDocument(collection, data) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const docRef = await this.db.collection(collection).add(data);
      return { id: docRef.id, ...data };
    } catch (error) {
      throw new Error(`Error adding document: ${error.message}`);
    }
  }
  
  // Example: Get all documents from a collection
  async getDocuments(collection) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const snapshot = await this.db.collection(collection).get();
      const documents = [];
      snapshot.forEach(doc => {
        documents.push({ id: doc.id, ...doc.data() });
      });
      return documents;
    } catch (error) {
      throw new Error(`Error fetching documents: ${error.message}`);
    }
  }
  
  // Example: Get a document by ID
  async getDocumentById(collection, id) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      const doc = await this.db.collection(collection).doc(id).get();
      if (!doc.exists) {
        throw new Error('Document not found');
      }
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      throw new Error(`Error fetching document: ${error.message}`);
    }
  }
  
  // Example: Update a document
  async updateDocument(collection, id, data) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      await this.db.collection(collection).doc(id).update(data);
      return { id, ...data };
    } catch (error) {
      throw new Error(`Error updating document: ${error.message}`);
    }
  }
  
  // Example: Delete a document
  async deleteDocument(collection, id) {
    try {
      // Check if db is initialized
      if (!this.db) {
        throw new Error('Database not initialized. Firebase may not be configured properly.');
      }
      await this.db.collection(collection).doc(id).delete();
      return { message: 'Document deleted successfully' };
    } catch (error) {
      throw new Error(`Error deleting document: ${error.message}`);
    }
  }
}

module.exports = new FirebaseService();