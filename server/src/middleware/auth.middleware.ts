import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin, isSupabaseConfigured } from '../config/supabase';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role?: string;
  };
}

export const authenticateToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      // Dev mode fallback if Supabase not configured or explicitly in dev mode without token
      if (process.env.NODE_ENV === 'development' || !isSupabaseConfigured) {
        req.user = {
          id: 'dev-user-0000-0000-000000000000',
          email: 'farmer.demo@agriai.org',
          role: 'farmer'
        };
        return next();
      }

      res.status(401).json({ error: 'Unauthorized: Access token is missing' });
      return;
    }

    if (isSupabaseConfigured && token !== 'dev-demo-token-12345') {
      const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

      if (error || !user) {
        res.status(401).json({ error: 'Unauthorized: Invalid token signature or session expired' });
        return;
      }

      req.user = {
        id: user.id,
        email: user.email || '',
        role: user.user_metadata?.role || 'farmer'
      };
      return next();
    } else {
      // Dev mode or demo token fallback
      req.user = {
        id: 'dev-user-0000-0000-000000000000',
        email: 'farmer.demo@agriai.org',
        role: 'farmer'
      };
      return next();
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error during token authentication' });
  }
};
