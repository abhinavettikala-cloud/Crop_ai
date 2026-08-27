import React from 'react';
import { getPhCategory, getNpkLevel } from '../../utils/agronomicHelpers';
import { FlaskConical, Gauge, Activity } from 'lucide-react';

interface SoilHealthMeterProps {
  ph: number;
  n: number;
  p: number;
  k: number;
  ec?: number;
  organicCarbon?: number;
  compact?: boolean;
}

export const SoilHealthMeter: React.FC<SoilHealthMeterProps> = ({
  ph,
  n,
  p,
  k,
  ec = 1.2,
  organicCarbon = 0.8,
  compact = false
}) => {
  const phInfo = getPhCategory(ph);
  const nLevel = getNpkLevel(n, 'N');
  const pLevel = getNpkLevel(p, 'P');
  const kLevel = getNpkLevel(k, 'K');

  // Calculate indicator position for pH range (0 to 14)
  const phPositionPercent = Math.min(100, Math.max(0, (ph / 14) * 100));

  return (
    <div className="space-y-4">
      {/* pH Meter Spectrum */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-400" /> Soil pH Spectrum
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${phInfo.color}`}>
            pH {ph} • {phInfo.label}
          </span>
        </div>

        <div className="relative w-full h-3 rounded-full bg-gradient-to-r from-red-500 via-amber-400 via-emerald-500 via-sky-400 to-purple-600 overflow-hidden shadow-inner">
          <div
            className="absolute top-0 bottom-0 w-2.5 bg-white border border-slate-900 shadow-md rounded-full transform -translate-x-1/2 transition-all duration-500"
            style={{ left: `${phPositionPercent}%` }}
          />
        </div>
        {!compact && (
          <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">{phInfo.description}</p>
        )}
      </div>

      {/* NPK Triple Meter */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-emerald-400" /> Primary Nutrient Status (NPK)
          </span>
          <span className="text-[10px] text-slate-400 font-mono">PPM Baseline</span>
        </div>

        {/* Nitrogen */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400 font-medium">Nitrogen (N)</span>
            <span className="text-slate-200 font-semibold">{n} ppm <span className="text-[10px] opacity-75">({nLevel.level})</span></span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full ${nLevel.color} transition-all duration-500 rounded-full`}
              style={{ width: `${nLevel.percent}%` }}
            />
          </div>
        </div>

        {/* Phosphorus */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400 font-medium">Phosphorus (P)</span>
            <span className="text-slate-200 font-semibold">{p} ppm <span className="text-[10px] opacity-75">({pLevel.level})</span></span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full ${pLevel.color} transition-all duration-500 rounded-full`}
              style={{ width: `${pLevel.percent}%` }}
            />
          </div>
        </div>

        {/* Potassium */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400 font-medium">Potassium (K)</span>
            <span className="text-slate-200 font-semibold">{k} ppm <span className="text-[10px] opacity-75">({kLevel.level})</span></span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full ${kLevel.color} transition-all duration-500 rounded-full`}
              style={{ width: `${kLevel.percent}%` }}
            />
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="text-[10px] text-slate-400 font-medium">Organic Carbon</div>
            <div className="text-xs font-bold text-emerald-400">{organicCarbon}%</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="text-[10px] text-slate-400 font-medium">Elect. Conductivity</div>
            <div className="text-xs font-bold text-sky-400">{ec} dS/m</div>
          </div>
        </div>
      )}
    </div>
  );
};
