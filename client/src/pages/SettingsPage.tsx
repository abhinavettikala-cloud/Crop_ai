import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { HealthService } from '../services/api';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Settings, User, ShieldCheck, Cpu, Database, CheckCircle2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, isDevMode } = useAuth();
  const [unitPref, setUnitPref] = useState<'metric' | 'imperial'>('metric');
  const [healthStatus, setHealthStatus] = useState<any>(null);

  useEffect(() => {
    HealthService.checkHealth().then(setHealthStatus).catch(console.error);
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">System & Profile Settings</h1>
        <p className="text-xs text-slate-400 mt-1">Manage measurement preferences and inspect AI engine status</p>
      </div>

      {/* Profile Card */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-400" /> User Profile Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Full Name" value={user?.full_name || ''} readOnly />
          <Input label="Organization / Cooperative" value={user?.organization || 'Independent Farm'} readOnly />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Unit Measurement System
          </label>
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            <button
              onClick={() => setUnitPref('metric')}
              className={`p-3 rounded-xl text-xs font-bold border transition ${
                unitPref === 'metric' ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/50' : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              Metric (Hectares, Kg, mm)
            </button>
            <button
              onClick={() => setUnitPref('imperial')}
              className={`p-3 rounded-xl text-xs font-bold border transition ${
                unitPref === 'imperial' ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/50' : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              Imperial (Acres, lbs, inches)
            </button>
          </div>
        </div>
      </div>

      {/* System & AI Engine Diagnostics */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-sky-400" /> AI Engine & Database Connectivity
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="text-slate-400 font-medium flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" /> Gemini SDK Engine
            </div>
            <div className="text-sm font-bold text-white">
              {healthStatus?.services?.gemini_ai === 'configured' ? 'Gemini 2.5 Pro Active' : 'Agronomic Synthesizer (Demo)'}
            </div>
            <div className="text-[11px] text-slate-400 leading-snug">
              Schema-enforced JSON compliance active for `@google/genai` model requests.
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="text-slate-400 font-medium flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-400" /> Database & RLS
            </div>
            <div className="text-sm font-bold text-white">
              {healthStatus?.services?.database === 'supabase_connected' ? 'Supabase PostgreSQL RLS' : 'In-Memory Dev Store'}
            </div>
            <div className="text-[11px] text-slate-400 leading-snug">
              Tenant isolation rules enforced via Supabase JWT or local dev session headers.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
