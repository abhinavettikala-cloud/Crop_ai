import { Request, Response } from 'express';
import { isGeminiConfigured } from '../config/gemini';
import { isSupabaseConfigured } from '../config/supabase';

export const getHealth = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({
    status: 'online',
    system: 'AI-Powered Agriculture Crop Advisory Engine',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    services: {
      gemini_ai: isGeminiConfigured ? 'configured' : 'synthesizer_mode (demo key)',
      database: isSupabaseConfigured ? 'supabase_connected' : 'in_memory_dev_mode'
    }
  });
};
