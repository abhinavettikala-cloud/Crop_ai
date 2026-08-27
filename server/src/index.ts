import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoutes from './routes/health.routes';
import farmRoutes from './routes/farm.routes';
import advisoryRoutes from './routes/advisory.routes';
import { apiGeneralRateLimiter } from './middleware/rateLimiter';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// CORS configuration
app.use(cors({
  origin: [CLIENT_ORIGIN, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

app.use(express.json());
app.use(apiGeneralRateLimiter);

// API Routes
app.use('/api', healthRoutes);
app.use('/api/farms', farmRoutes);
app.use('/api/advisories', advisoryRoutes);
app.use('/api/advisory', advisoryRoutes);

// Root route redirect/info
app.get('/', (req, res) => {
  res.json({
    message: "AgriMind AI Backend API Server is running.",
    frontend_app_url: CLIENT_ORIGIN,
    health_check: "http://localhost:5000/api/health"
  });
});

// Custom 404 handler for non-existent routes
app.use((req, res) => {
  res.status(404).json({
    error: `Cannot ${req.method} ${req.originalUrl}`,
    hint: `If you are attempting to view the Web Application, please open ${CLIENT_ORIGIN} in your browser instead.`
  });
});

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🌾 AI Crop Advisory Server running on http://localhost:${PORT}`);
  console.log(`   Health Check: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});
