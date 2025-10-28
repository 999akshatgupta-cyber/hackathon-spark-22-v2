const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Set connection timeout
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    console.log('✅ MongoDB connected successfully');
    process.env.USE_FALLBACK = 'false'; // MongoDB is working
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('🔄 Switching to in-memory fallback mode for testing...');
    process.env.USE_FALLBACK = 'true'; // Use fallback storage
    // Don't exit, continue with fallback
  }
};

module.exports = connectDB;
