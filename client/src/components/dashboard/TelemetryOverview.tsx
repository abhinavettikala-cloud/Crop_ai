import React from 'react';
import { FarmParcel, CropAdvisoryRecord } from '../../types/agronomy.types';
import { Sprout, Layers, Award, ShieldCheck } from 'lucide-react';

interface TelemetryOverviewProps {
  farms: FarmParcel[];
  advisories: CropAdvisoryRecord[];
}

export const TelemetryOverview: React.FC<TelemetryOverviewProps> = ({ farms, advisories }) => {
  const totalArea = farms.reduce((acc, f) => acc + (f.area || 0), 0);
  const avgSuitability = advisories.length > 0
    ? Math.round(advisories.reduce((acc, a) => acc + (a.overall_suitability_score || 0), 0) / advisories.length)
    : 85;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <div className="text-xs text-slate-400 font-medium">Registered Parcels</div>
          <div className="text-2xl font-extrabold text-white">{farms.length}</div>
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
          <Sprout className="w-6 h-6" />
        </div>
        <div>
          <div className="text-xs text-slate-400 font-medium">Total Cultivated Area</div>
          <div className="text-2xl font-extrabold text-white">{totalArea.toFixed(1)} <span className="text-xs font-normal text-slate-400">Acres</span></div>
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
          <Award className="w-6 h-6" />
        </div>
        <div>
          <div className="text-xs text-slate-400 font-medium">Advisories Generated</div>
          <div className="text-2xl font-extrabold text-white">{advisories.length}</div>
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <div className="text-xs text-slate-400 font-medium">Avg Suitability Score</div>
          <div className="text-2xl font-extrabold text-amber-300">{avgSuitability} / 100</div>
        </div>
      </div>
    </div>
  );
};
