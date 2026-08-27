import { useState, useEffect, useCallback } from 'react';
import { FarmParcel } from '../types/agronomy.types';
import { FarmService } from '../services/api';

export function useFarms() {
  const [farms, setFarms] = useState<FarmParcel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFarms = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await FarmService.listFarms();
      setFarms(data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Failed to fetch farms');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFarms();
  }, [fetchFarms]);

  const addFarm = async (farmInput: Partial<FarmParcel>) => {
    const newFarm = await FarmService.createFarm(farmInput);
    setFarms(prev => [newFarm, ...prev]);
    return newFarm;
  };

  const removeFarm = async (id: string) => {
    await FarmService.deleteFarm(id);
    setFarms(prev => prev.filter(f => f.id !== id));
  };

  return { farms, loading, error, refreshFarms: fetchFarms, addFarm, removeFarm };
}
