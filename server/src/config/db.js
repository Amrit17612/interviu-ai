import mongoose from 'mongoose';

/**
 * Establishes a connection to MongoDB Atlas.
 * Configured strictly via process.env.MONGODB_URI.
 */
export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn(
      '\x1b[33m%s\x1b[0m', // Yellow warning console output
      '⚠️  [DATABASE WARNING]: MONGODB_URI is not defined in environment variables.',
      '\n   The database connection was skipped. Models and dynamic data will not function.',
      '\n   To resolve: copy server/.env.example to server/.env and fill in MONGODB_URI.'
    );
    return null;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.info(
      '\x1b[32m%s\x1b[0m', // Green info output
      `✅ [DATABASE SUCCESS]: Connected to MongoDB Atlas - Host: ${conn.connection.host}`
    );
    return conn;
  } catch (error) {
    console.error(
      '\x1b[31m%s\x1b[0m', // Red error output
      `❌ [DATABASE ERROR]: Failed to connect to MongoDB. Details: ${error.message}`
    );
    // In production, we typically exit the process. In dev/validation, we log and proceed
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
    return null;
  }
};
