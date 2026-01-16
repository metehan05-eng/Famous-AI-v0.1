import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import famousRoutes from './routes/famous.js';
import allocateRoutes from './routes/allocate.js';
import dashboardRoutes from './routes/dashboard.js';
import disclaimerRoutes from './routes/disclaimer.js';
import { seedSampleData } from './utils/seedData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security and middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting to prevent abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Routes
app.use('/auth', authRoutes);
app.use('/famous', famousRoutes);
app.use('/allocate', allocateRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/disclaimer', disclaimerRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Famous AI Backend - Simulated Fame Scoring for Entertainment Only',
    disclaimer: 'This platform is for entertainment and analytics only. No real money or investments involved.'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Seed sample data
await seedSampleData();

// Start server
app.listen(PORT, () => {
  console.log(`Famous AI Backend server running on port ${PORT}`);
});