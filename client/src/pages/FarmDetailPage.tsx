import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FarmParcel, CropAdvisoryRecord } from '../types/agronomy.types';
import { FarmService, AdvisoryService } from '../services/api';
import { SoilHealthMeter } from '../components/dashboard/SoilHealthMeter';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { MapPin, Droplets, Mountain, Sparkles, ArrowLeft, History, Trash2 } from 'lucide-react';

export const FarmDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [farm, setFarm] = useState<FarmParcel | null>(null);
  const [advisories, setAdvisories] = useState<CropAdvisoryRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;
    async function loadData() {
      try {
        setLoading(true);
        const farmData = await FarmService.getFarm(id!);
        setFarm(farmData);

        const allAdvisories = await AdvisoryService.listAdvisories();
        setAdvisories(allAdvisories.filter(a => a.farm_id === id));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 glass-card rounded-2xl">
        <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
        Loading parcel telemetry baseline...
      </div>
    );
  }

  if (!farm) {
    return (
      <div className="p-12 text-center glass-card rounded-2xl space-y-4">
        <h2 className="text-xl font-bold text-white">Parcel Not Found</h2>
        <Button variant="secondary" onClick={() => navigate('/dashboard')}>
          Back to Overview
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 mb-2 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">{farm.name}</h1>
            <Badge variant="emerald">{farm.soil_type} Soil</Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span>{farm.area} {farm.area_unit}</span> •
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              {farm.latitude}°, {farm.longitude}°
            </span>
          </p>
        </div>

        <Button
          onClick={() => navigate(`/advisor/new?farmId=${farm.id}`)}
          leftIcon={<Sparkles className="w-4 h-4" />}
        >
          Run AI Advisory For Parcel
        </Button>
      </div>

      {/* Main Grid: Soil Telemetry & Attached Advisories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Soil Health Meter */}
        <div className="lg:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold text-white">Soil Baseline Telemetry</h2>
          <SoilHealthMeter
            ph={farm.soil_ph}
            n={farm.nitrogen_ppm}
            p={farm.phosphorus_ppm}
            k={farm.potassium_ppm}
            ec={farm.electrical_conductivity}
            organicCarbon={farm.organic_carbon_percent}
          />

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="text-slate-400 font-medium flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-sky-400" /> Irrigation Infrastructure
              </div>
              <div className="text-sm font-bold text-slate-100 mt-1">{farm.irrigation_source}</div>
              <div className="text-[10px] text-slate-400 capitalize">Water Quality: {farm.water_quality}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="text-slate-400 font-medium flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-amber-400" /> Topography & Elevation
              </div>
              <div className="text-sm font-bold text-slate-100 mt-1">
                {farm.elevation_meters ? `${farm.elevation_meters} meters` : 'Flat Lowland'}
              </div>
            </div>
          </div>
        </div>

        {/* Parcel Advisory History */}
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <History className="w-4 h-4 text-purple-400" />
            Advisory History ({advisories.length})
          </h2>

          {advisories.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
              No historical advisory runs found for this parcel.
            </div>
          ) : (
            <div className="space-y-3">
              {advisories.map((a) => (
                <div
                  key={a.id}
                  onClick={() => navigate(`/advisor/${a.id}`)}
                  className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 cursor-pointer transition flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-200">
                      {a.advisory_response?.primary_crop_recommendation?.crop_name || a.intended_crop || 'Advisory'}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {a.season} • {new Date(a.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-400">{a.overall_suitability_score}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
