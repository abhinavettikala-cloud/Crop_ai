import React from 'react';
import { Sun, CloudRain, Wind, Thermometer, ShieldAlert } from 'lucide-react';

export const WeatherWidget: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-amber-400 animate-pulse" />
          <span className="font-bold text-sm text-slate-100">Microclimate Weather Outlook</span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
          Live Telemetry
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
          <Thermometer className="w-4 h-4 text-rose-400 mx-auto mb-1" />
          <div className="text-[10px] text-slate-400">Avg Temp</div>
          <div className="text-sm font-bold text-slate-100">28°C</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
          <CloudRain className="w-4 h-4 text-sky-400 mx-auto mb-1" />
          <div className="text-[10px] text-slate-400">Precipitation</div>
          <div className="text-sm font-bold text-sky-300">12 mm/wk</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
          <Wind className="w-4 h-4 text-teal-400 mx-auto mb-1" />
          <div className="text-[10px] text-slate-400">Humidity</div>
          <div className="text-sm font-bold text-slate-100">64%</div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-200 leading-snug">
          <span className="font-bold">Monsoon Surge Alert:</span> Expected +18mm rainfall in next 48 hours. Ensure field runoff channels are cleared prior to foliar applications.
        </div>
      </div>
    </div>
  );
};
