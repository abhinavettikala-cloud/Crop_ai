import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { DbService } from '../services/db.service';
import { GeminiService, buildAdvisoryPrompt } from '../services/gemini.service';
import { MODEL_NAMES } from '../config/gemini';

export const generateAdvisory = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { farm_id, season, intended_crop, farming_objective, budget_allocated, currency, specific_risks } = req.body;

    // 1. Fetch Farm Parcel
    const farm = await DbService.getFarmById(farm_id, userId);
    if (!farm) {
      res.status(404).json({ error: 'Target farm parcel not found or unauthorized' });
      return;
    }

    // 2. Call Gemini Service
    const { payload, executionTimeMs, promptTokens, completionTokens } = await GeminiService.generateAdvisory(farm, req.body);

    // 3. Save Advisory Record in Database
    const rawPromptPayload = {
      farm,
      request: req.body,
      generated_at: new Date().toISOString()
    };

    const savedAdvisory = await DbService.saveAdvisory({
      user_id: userId,
      farm_id: farm.id,
      season,
      intended_crop: intended_crop || payload.primary_crop_recommendation.crop_name,
      farming_objective,
      budget_allocated: budget_allocated || 0,
      currency: currency || 'USD',
      raw_prompt_payload: rawPromptPayload,
      advisory_response: payload,
      overall_suitability_score: payload.overall_suitability_score,
      status: 'completed'
    });

    // 4. Log Audit metadata
    await DbService.logAudit({
      advisory_id: savedAdvisory.id,
      user_id: userId,
      action: 'GENERATE_ADVISORY',
      execution_time_ms: executionTimeMs,
      model_name: MODEL_NAMES.REASONING_PRO,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens
    });

    res.status(201).json({
      success: true,
      data: savedAdvisory
    });
  } catch (error: any) {
    console.error('Error generating advisory:', error);
    res.status(500).json({ error: error.message || 'Failed to generate advisory report' });
  }
};

export const listAdvisories = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const advisories = await DbService.listAdvisories(userId);
    res.status(200).json({ success: true, data: advisories });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to fetch advisories' });
  }
};

export const getAdvisory = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const advisory = await DbService.getAdvisoryById(id, userId);

    if (!advisory) {
      res.status(404).json({ error: 'Advisory report not found or unauthorized' });
      return;
    }

    res.status(200).json({ success: true, data: advisory });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to fetch advisory report' });
  }
};

export const deleteAdvisory = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const success = await DbService.deleteAdvisory(id, userId);

    if (!success) {
      res.status(404).json({ error: 'Advisory record not found or unauthorized' });
      return;
    }

    res.status(200).json({ success: true, message: 'Advisory record deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to delete advisory record' });
  }
};
