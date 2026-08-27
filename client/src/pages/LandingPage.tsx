import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, Sparkles, ShieldCheck, BarChart3, Database, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/common/Button';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="w-full glass-panel border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-600/30">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="font-bold text-lg text-white">AgriMind AI</div>
            <div className="text-[10px] text-slate-400">Gemini 2.5 Precision Agronomy</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login" className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-2">
            Sign In
          </Link>
          <Link to="/register" className="text-xs font-semibold px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20">
            Get Started Free
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-6 max-w-6xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Powered by Google Gemini 2.5 Pro & Flash
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Precision AI Crop Advisory for <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
            Maximum Yield & Sustainable Farming
          </span>
        </h1>

        <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-400 leading-relaxed">
          Transform complex soil chemistry (pH, NPK, Organic Carbon), microclimate forecasts, and water availability into rigid, schema-enforced agronomic blueprints, stage-by-stage nutrient management schedules, and predictive pest controls.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button size="lg" onClick={() => navigate('/dashboard')} rightIcon={<ArrowRight className="w-5 h-5" />}>
            Launch Farm Dashboard
          </Button>
          <Button size="lg" variant="secondary" onClick={() => navigate('/advisor/new')}>
            Try Sample Advisory Generator
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-800 hover:border-emerald-500/40 transition">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Database className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Multi-Variable Soil Profiling</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Record precise lab metrics for NPK, soil pH spectrum, electrical conductivity, and organic matter to unlock tailored soil amendment plans.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-800 hover:border-emerald-500/40 transition">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Gemini 2.5 Structured Reasoning</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Zero hallucination. Strict Zod JSON schema enforcement guarantees scientifically sound recommendations for every agro-ecological zone.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl space-y-4 border border-slate-800 hover:border-emerald-500/40 transition">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <BarChart3 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Financial & Risk Modeling</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Detailed input cost allocations, breakeven thresholds, and projected gross margins per acre alongside climate mitigation protocols.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        © 2026 AgriMind AI Assistant • Precision Agriculture Platform
      </footer>
    </div>
  );
};
