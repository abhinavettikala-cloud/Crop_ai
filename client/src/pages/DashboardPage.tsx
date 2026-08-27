import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFarms } from '../hooks/useFarms';
import { useAdvisory } from '../hooks/useAdvisory';
import { FarmCard } from '../components/dashboard/FarmCard';
import { WeatherWidget } from '../components/dashboard/WeatherWidget';
import { TelemetryOverview } from '../components/dashboard/TelemetryOverview';
import { Button } from '../components/common/Button';
import { PlusCircle, Sparkles, Sprout, ArrowRight, ShieldCheck, History } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { farms, loading: loadingFarms, removeFarm } = useFarms();
  const { advisories, loading: loadingAdvisories } = useAdvisory();
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Dashboard Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Agronomic Parcel Overview
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry, soil baseline indicators, and AI advisory schedules
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/farms/new')}
            leftIcon={<PlusCircle className="w-4 h-4" />}
          >
            Add Land Parcel
          </Button>

          <Button
            size="sm"
            onClick={() => navigate('/advisor/new')}
            leftIcon={<Sparkles className="w-4 h-4" />}
          >
            Run New Advisory
          </Button>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <TelemetryOverview farms={farms} advisories={advisories} />

      {/* Grid: Weather & Active Parcels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Parcels Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              Registered Land Parcels ({farms.length})
            </h2>
            <button
              onClick={() => navigate('/farms/new')}
              className="text-xs font-semibold text-emerald-400 hover:underline flex items-center gap-1"
            >
              Register New <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {loadingFarms ? (
            <div className="p-12 text-center text-slate-400 glass-card rounded-2xl">
              <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
              Loading registered farm parcels...
            </div>
          ) : farms.length === 0 ? (
            <div className="p-12 text-center glass-card rounded-2xl space-y-4 border border-dashed border-slate-800">
              <Sprout className="w-12 h-12 text-slate-600 mx-auto" />
              <div>
                <h3 className="font-bold text-slate-200">No Farm Parcels Registered Yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                  Add your land parcel details (area, location, soil pH, NPK levels) to generate tailored AI advisories.
                </p>
              </div>
              <Button onClick={() => navigate('/farms/new')} leftIcon={<PlusCircle className="w-4 h-4" />}>
                Register First Parcel
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {farms.map((farm) => (
                <FarmCard key={farm.id} farm={farm} onDelete={removeFarm} />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: Weather & Recent Advisory Feed */}
        <div className="space-y-6">
          <WeatherWidget />

          {/* Recent Advisories Widget */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                <History className="w-4 h-4 text-purple-400" />
                Recent Advisories
              </h3>
              <button
                onClick={() => navigate('/history')}
                className="text-[11px] text-emerald-400 font-semibold hover:underline"
              >
                View All
              </button>
            </div>

            {loadingAdvisories ? (
              <div className="text-xs text-slate-400 py-4 text-center">Loading past advisories...</div>
            ) : advisories.length === 0 ? (
              <div className="text-xs text-slate-400 py-6 text-center bg-slate-900/50 rounded-xl border border-slate-800">
                No advisories run yet. Select a farm and trigger your first assessment.
              </div>
            ) : (
              <div className="space-y-3">
                {advisories.slice(0, 3).map((advisory) => (
                  <div
                    key={advisory.id}
                    onClick={() => navigate(`/advisor/${advisory.id}`)}
                    className="p-3 rounded-xl bg-slate-900/70 hover:bg-slate-800/80 border border-slate-800/80 cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">
                        {advisory.advisory_response?.primary_crop_recommendation?.crop_name || advisory.intended_crop || 'Advisory Run'}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {advisory.farm?.name || 'Parcel'} • {new Date(advisory.created_at).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-extrabold text-emerald-400">
                        {advisory.overall_suitability_score}%
                      </div>
                      <div className="text-[9px] text-slate-500 uppercase">Score</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
