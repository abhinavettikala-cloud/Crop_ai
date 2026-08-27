import { supabaseAdmin, isSupabaseConfigured } from '../config/supabase';
import { FarmParcel, CropAdvisoryRecord } from '../types/agronomy.types';
import { CreateFarmInput, UpdateFarmInput } from '../schemas/farm.schema';
import { v4 as uuidv4 } from 'uuid';

// In-memory dev fallback store when Supabase is not connected or unreachable
const inMemoryFarms: Map<string, FarmParcel> = new Map();
const inMemoryAdvisories: Map<string, CropAdvisoryRecord> = new Map();

// Initialize default seed farm data for demo user
const devUserId = 'dev-user-0000-0000-000000000000';
const seedFarmId1 = 'f0000000-0000-0000-0000-000000000001';
const seedFarmId2 = 'f0000000-0000-0000-0000-000000000002';

inMemoryFarms.set(seedFarmId1, {
  id: seedFarmId1,
  user_id: devUserId,
  name: 'Green Valley Plot Alpha',
  area: 12.5,
  area_unit: 'acres',
  latitude: 28.6139,
  longitude: 77.2090,
  elevation_meters: 215,
  soil_type: 'Loamy',
  soil_ph: 6.8,
  organic_carbon_percent: 1.1,
  nitrogen_ppm: 145,
  phosphorus_ppm: 42,
  potassium_ppm: 210,
  electrical_conductivity: 0.9,
  irrigation_source: 'Drip & Borewell',
  water_quality: 'fresh',
  created_at: new Date(Date.now() - 86400000 * 10).toISOString(),
  updated_at: new Date(Date.now() - 86400000 * 10).toISOString()
});

inMemoryFarms.set(seedFarmId2, {
  id: seedFarmId2,
  user_id: devUserId,
  name: 'Highland Acres Beta',
  area: 8.0,
  area_unit: 'hectares',
  latitude: 19.0760,
  longitude: 72.8777,
  elevation_meters: 450,
  soil_type: 'Black Cotton',
  soil_ph: 7.9,
  organic_carbon_percent: 0.7,
  nitrogen_ppm: 98,
  phosphorus_ppm: 25,
  potassium_ppm: 340,
  electrical_conductivity: 1.6,
  irrigation_source: 'Canal',
  water_quality: 'moderate',
  created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  updated_at: new Date(Date.now() - 86400000 * 5).toISOString()
});

export class DbService {
  // === FARMS CRUD ===
  static async listFarms(userId: string): Promise<FarmParcel[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('farms')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data) return data as FarmParcel[];
      } catch (err: any) {
        console.warn(`[Supabase Fetch Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    return Array.from(inMemoryFarms.values()).filter(f => f.user_id === userId);
  }

  static async getFarmById(id: string, userId: string): Promise<FarmParcel | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('farms')
          .select('*')
          .eq('id', id)
          .eq('user_id', userId)
          .single();

        if (!error && data) return data as FarmParcel;
      } catch (err: any) {
        console.warn(`[Supabase Fetch Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const farm = inMemoryFarms.get(id);
    if (!farm || farm.user_id !== userId) return null;
    return farm;
  }

  static async createFarm(userId: string, input: CreateFarmInput): Promise<FarmParcel> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('farms')
          .insert([{ ...input, user_id: userId }])
          .select()
          .single();

        if (!error && data) return data as FarmParcel;
      } catch (err: any) {
        console.warn(`[Supabase Insert Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const newId = uuidv4();
    const now = new Date().toISOString();
    const newFarm: FarmParcel = {
      id: newId,
      user_id: userId,
      ...input,
      created_at: now,
      updated_at: now
    };
    inMemoryFarms.set(newId, newFarm);
    return newFarm;
  }

  static async updateFarm(id: string, userId: string, input: UpdateFarmInput): Promise<FarmParcel | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('farms')
          .update({ ...input, updated_at: new Date().toISOString() })
          .eq('id', id)
          .eq('user_id', userId)
          .select()
          .single();

        if (!error && data) return data as FarmParcel;
      } catch (err: any) {
        console.warn(`[Supabase Update Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const existing = inMemoryFarms.get(id);
    if (!existing || existing.user_id !== userId) return null;

    const updated: FarmParcel = {
      ...existing,
      ...input,
      updated_at: new Date().toISOString()
    };
    inMemoryFarms.set(id, updated);
    return updated;
  }

  static async deleteFarm(id: string, userId: string): Promise<boolean> {
    if (isSupabaseConfigured) {
      try {
        const { error } = await supabaseAdmin
          .from('farms')
          .delete()
          .eq('id', id)
          .eq('user_id', userId);

        if (!error) return true;
      } catch (err: any) {
        console.warn(`[Supabase Delete Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const existing = inMemoryFarms.get(id);
    if (!existing || existing.user_id !== userId) return false;
    inMemoryFarms.delete(id);
    return true;
  }

  // === ADVISORIES CRUD ===
  static async saveAdvisory(record: Omit<CropAdvisoryRecord, 'id' | 'created_at'>): Promise<CropAdvisoryRecord> {
    const newId = uuidv4();
    const now = new Date().toISOString();

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('advisories')
          .insert([{ ...record, id: newId, created_at: now }])
          .select()
          .single();

        if (!error && data) return data as CropAdvisoryRecord;
      } catch (err: any) {
        console.warn(`[Supabase Advisory Save Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const newRecord: CropAdvisoryRecord = {
      ...record,
      id: newId,
      created_at: now
    };
    inMemoryAdvisories.set(newId, newRecord);
    return newRecord;
  }

  static async listAdvisories(userId: string): Promise<CropAdvisoryRecord[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('advisories')
          .select('*, farms(*)')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data) return data as CropAdvisoryRecord[];
      } catch (err: any) {
        console.warn(`[Supabase Advisory List Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const userAdvisories = Array.from(inMemoryAdvisories.values())
      .filter(a => a.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return userAdvisories.map(a => ({
      ...a,
      farm: inMemoryFarms.get(a.farm_id)
    }));
  }

  static async getAdvisoryById(id: string, userId: string): Promise<CropAdvisoryRecord | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin
          .from('advisories')
          .select('*, farms(*)')
          .eq('id', id)
          .eq('user_id', userId)
          .single();

        if (!error && data) return data as CropAdvisoryRecord;
      } catch (err: any) {
        console.warn(`[Supabase Advisory Get Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const advisory = inMemoryAdvisories.get(id);
    if (!advisory || advisory.user_id !== userId) return null;

    return {
      ...advisory,
      farm: inMemoryFarms.get(advisory.farm_id)
    };
  }

  static async deleteAdvisory(id: string, userId: string): Promise<boolean> {
    if (isSupabaseConfigured) {
      try {
        const { error } = await supabaseAdmin
          .from('advisories')
          .delete()
          .eq('id', id)
          .eq('user_id', userId);

        if (!error) return true;
      } catch (err: any) {
        console.warn(`[Supabase Advisory Delete Warning] ${err.message}. Falling back to in-memory store.`);
      }
    }

    const existing = inMemoryAdvisories.get(id);
    if (!existing || existing.user_id !== userId) return false;
    inMemoryAdvisories.delete(id);
    return true;
  }

  static async logAudit(auditData: {
    advisory_id?: string;
    user_id: string;
    action: string;
    execution_time_ms: number;
    model_name: string;
    prompt_tokens?: number;
    completion_tokens?: number;
  }): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabaseAdmin.from('advisory_audit_logs').insert([auditData]);
      } catch (err) {
        // Silently catch audit log network errors
      }
    }
  }
}
