import rateLimit from 'express-rate-limit';

export const advisoryRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 30, // Limit each IP or token to 30 advisory generations per hour
  message: {
    error: 'Too many advisory generation requests from this IP/account. Please try again after an hour.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export const apiGeneralRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: {
    error: 'Rate limit exceeded for general API endpoints.'
  }
});
