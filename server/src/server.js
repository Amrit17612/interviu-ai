import dotenv from 'dotenv';
import http from 'http';
import app from './app.js';
import { connectDB } from './config/db.js';
import mongoose from 'mongoose';

// 1. Initialize environment variables
dotenv.config();

const PORT = process.env.PORT || 5001;
const server = http.createServer(app);

// 2. Establish server setup and database connections
const startServer = async () => {
  // Try connecting to MongoDB Atlas
  await connectDB();

  // Listen on configured port
  server.listen(PORT, () => {
    console.info(
      '\x1b[32m%s\x1b[0m',
      `🚀 [SERVER RUNNING]: Interviu AI backend active in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
    );
  });
};

// 3. Graceful Shutdown handlers
const gracefulShutdown = (signal) => {
  console.warn(
    `⚠️ [PROCESS MONITOR]: Received ${signal}. Commencing graceful shutdown...`
  );

  server.close(async () => {
    console.info('🛡️ [SERVER STOPPED]: Express HTTP server closed.');

    try {
      if (mongoose.connection && mongoose.connection.readyState === 1) {
        await mongoose.connection.close();
        console.info(
          '🔌 [DATABASE DISCONNECTED]: MongoDB Atlas connection closed.'
        );
      }
      process.exit(0);
    } catch (err) {
      console.error(
        '❌ [SHUTDOWN ERROR]: Error while shutting down database:',
        err.message
      );
      process.exit(1);
    }
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Catch unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ [UNHANDLED REJECTION]:', err.message);
  // Keep running in development, but crash in production to let orchestrator restart it
  if (process.env.NODE_ENV === 'production') {
    gracefulShutdown('unhandledRejection');
  }
});

startServer();
