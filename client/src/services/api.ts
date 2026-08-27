import axios from 'axios';
import { FarmParcel, CropAdvisoryRecord, GenerateAdvisoryInput } from '../types/agronomy.types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(async (config) => {
  if (isSupabaseConfigured) {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
    }
  } else {
    // Attach demo dev token for seamless offline development
    config.headers.Authorization = `Bearer dev-demo-token-12345`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const FarmService = {
  async listFarms(): Promise<FarmParcel[]> {
    const res = await api.get<{ success: boolean; data: FarmParcel[] }>('/farms');
    return res.data.data;
  },

  async getFarm(id: string): Promise<FarmParcel> {
    const res = await api.get<{ success: boolean; data: FarmParcel }>(`/farms/${id}`);
    return res.data.data;
  },

  async createFarm(data: Partial<FarmParcel>): Promise<FarmParcel> {
    const res = await api.post<{ success: boolean; data: FarmParcel }>('/farms', data);
    return res.data.data;
  },

  async updateFarm(id: string, data: Partial<FarmParcel>): Promise<FarmParcel> {
    const res = await api.put<{ success: boolean; data: FarmParcel }>(`/farms/${id}`, data);
    return res.data.data;
  },

  async deleteFarm(id: string): Promise<boolean> {
    const res = await api.delete<{ success: boolean; message: string }>(`/farms/${id}`);
    return res.data.success;
  }
};

export const AdvisoryService = {
  async generateAdvisory(input: GenerateAdvisoryInput): Promise<CropAdvisoryRecord> {
    const res = await api.post<{ success: boolean; data: CropAdvisoryRecord }>('/advisory/generate', input);
    return res.data.data;
  },

  async listAdvisories(): Promise<CropAdvisoryRecord[]> {
    const res = await api.get<{ success: boolean; data: CropAdvisoryRecord[] }>('/advisories');
    return res.data.data;
  },

  async getAdvisory(id: string): Promise<CropAdvisoryRecord> {
    const res = await api.get<{ success: boolean; data: CropAdvisoryRecord }>(`/advisories/${id}`);
    return res.data.data;
  },

  async deleteAdvisory(id: string): Promise<boolean> {
    const res = await api.delete<{ success: boolean }>(`/advisories/${id}`);
    return res.data.success;
  }
};

export const HealthService = {
  async checkHealth() {
    const res = await api.get('/health');
    return res.data;
  }
};

export default api;
