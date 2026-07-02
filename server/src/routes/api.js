import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

/**
 * @route   GET /api/health
 * @desc    System health checks and DB integration status
 * @access  Public
 */
router.get('/health', (req, res) => {
  const dbStates = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const dbStatus = mongoose.connection
    ? dbStates[mongoose.connection.readyState]
    : 'disconnected';

  res.status(200).json({
    status: 'OK',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development',
    database: dbStatus,
    message: 'Interviu AI server is online and operational.',
  });
});

export default router;
