import { useState, useEffect, useCallback } from 'react';
import { CropAdvisoryRecord, GenerateAdvisoryInput } from '../types/agronomy.types';
import { AdvisoryService } from '../services/api';

export function useAdvisory() {
  const [advisories, setAdvisories] = useState<CropAdvisoryRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [generating, setGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdvisories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await AdvisoryService.listAdvisories();
      setAdvisories(data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Failed to fetch advisories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdvisories();
  }, [fetchAdvisories]);

  const generateNewAdvisory = async (input: GenerateAdvisoryInput) => {
    try {
      setGenerating(true);
      setError(null);
      const record = await AdvisoryService.generateAdvisory(input);
      setAdvisories(prev => [record, ...prev]);
      return record;
    } catch (err: any) {
      const errMsg = err.response?.data?.error || err.message || 'Failed to generate advisory';
      setError(errMsg);
      throw new Error(errMsg);
    } finally {
      setGenerating(false);
    }
  };

  const removeAdvisory = async (id: string) => {
    await AdvisoryService.deleteAdvisory(id);
    setAdvisories(prev => prev.filter(a => a.id !== id));
  };

  return {
    advisories,
    loading,
    generating,
    error,
    refreshAdvisories: fetchAdvisories,
    generateNewAdvisory,
    removeAdvisory
  };
}
