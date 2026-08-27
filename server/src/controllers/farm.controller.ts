import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { DbService } from '../services/db.service';

export const listFarms = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const farms = await DbService.listFarms(userId);
    res.status(200).json({ success: true, data: farms });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to retrieve farms' });
  }
};

export const getFarm = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const farm = await DbService.getFarmById(id, userId);

    if (!farm) {
      res.status(404).json({ error: 'Farm parcel not found or unauthorized' });
      return;
    }

    res.status(200).json({ success: true, data: farm });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to fetch farm parcel' });
  }
};

export const createFarm = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const newFarm = await DbService.createFarm(userId, req.body);
    res.status(201).json({ success: true, data: newFarm });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to create farm parcel' });
  }
};

export const updateFarm = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const updatedFarm = await DbService.updateFarm(id, userId, req.body);

    if (!updatedFarm) {
      res.status(404).json({ error: 'Farm parcel not found or unauthorized' });
      return;
    }

    res.status(200).json({ success: true, data: updatedFarm });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update farm parcel' });
  }
};

export const deleteFarm = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const success = await DbService.deleteFarm(id, userId);

    if (!success) {
      res.status(404).json({ error: 'Farm parcel not found or unauthorized' });
      return;
    }

    res.status(200).json({ success: true, message: 'Farm parcel deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to delete farm parcel' });
  }
};
