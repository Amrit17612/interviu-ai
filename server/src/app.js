import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import apiRouter from './routes/api.js';
import { errorHandler } from './middleware/errorHandler.js';

// Load environment variables in development/validation if not already loaded by entrypoint
dotenv.config();

const app = express();

// 1. Basic security headers
app.use(helmet());

// 2. CORS configuration (allowing requests from client URL)
const clientUrl = process.env.CLIENT_URL || 'http://localhost:3000';
app.use(
  cors({
    origin: clientUrl,
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// 3. HTTP Request Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// 4. Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 5. Global Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'FAIL',
    message:
      'Too many requests from this IP, please try again after 15 minutes.',
  },
});
app.use('/api', limiter);

// 6. Mount core routes
app.use('/api', apiRouter);

// 7. Fallback route for 404
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'FAIL',
    message: `Resource not found: ${req.originalUrl}`,
  });
});

// 8. Global error interceptor
app.use(errorHandler);

export default app;
