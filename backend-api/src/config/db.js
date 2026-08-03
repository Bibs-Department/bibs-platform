const mongoose = require("mongoose");

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.warn("[DB] MONGODB_URI is not set. Starting without a database connection.");
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000
    });

    console.log(`[DB] MongoDB connected: ${mongoose.connection.name}`);
    return mongoose.connection;
  } catch (error) {
    console.warn(`[DB] MongoDB connection failed: ${error.message}`);
    console.warn("[DB] Starting without database. Some features will be unavailable.");
    return null;
  }
}

module.exports = connectDatabase;
