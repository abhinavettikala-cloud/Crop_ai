import React from 'react';
import { CropAdvisoryPayload } from '../../types/agronomy.types';
import { getSuitabilityBadge } from '../../utils/agronomicHelpers';
import { Award, Calendar, Clock, Sprout, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';

interface AdvisoryHeroSummaryProps {
  payload: CropAdvisoryPayload;
  season: string;
  parcelName: string;
}

export const AdvisoryHeroSummary: React.FC<AdvisoryHeroSummaryProps> = ({ payload, season, parcelName }) => {
  const score = payload.overall_suitability_score;
  const badge = getSuitabilityBadge(score);
  const crop = payload.primary_crop_recommendation;

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-slate-900/90 to-slate-950 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Verified Agronomic Assessment
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-semibold text-slate-300">{season}</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-semibold text-slate-300">{parcelName}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            {crop.crop_name}
            <span className="text-sm font-normal text-slate-400 italic font-serif">
              ({crop.botanical_name})
            </span>
          </h1>
        </div>

        {/* Suitability Score Gauge */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl shrink-0">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-16 h-16 transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="6"
                className="text-slate-800"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="6"
                className="text-emerald-400 transition-all duration-1000"
                fill="transparent"
                strokeDasharray={163.3}
                strokeDashoffset={163.3 - (163.3 * score) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-extrabold text-lg text-white">{score}</span>
          </div>

          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Suitability Index</div>
            <div className={`text-xs font-bold ${badge.textClass}`}>{badge.label}</div>
            <div className="text-[10px] text-slate-400">Scale 0 - 100</div>
          </div>
        </div>
      </div>

      {/* Executive Summary Paragraph */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-sm text-slate-200 leading-relaxed">
        <span className="font-bold text-emerald-400">Executive Summary: </span>
        {payload.executive_summary}
      </div>

      {/* Key Agronomic Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Projected Yield Range</div>
            <div className="text-base font-extrabold text-white mt-0.5">
              {crop.expected_yield_per_acre.min} - {crop.expected_yield_per_acre.max}
              <span className="text-xs font-normal text-slate-400 ml-1">{crop.expected_yield_per_acre.unit}</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Optimal Sowing Window</div>
            <div className="text-base font-bold text-sky-300 mt-0.5">{crop.sowing_window}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Crop Maturity Duration</div>
            <div className="text-base font-bold text-amber-300 mt-0.5">{crop.expected_duration_days} Days</div>
          </div>
        </div>
      </div>

      {/* Recommended Cultivars Pill Bar */}
      <div className="flex items-center gap-2 flex-wrap pt-2">
        <span className="text-xs font-semibold text-slate-400">High-Yield Cultivars:</span>
        {crop.recommended_varieties.map((varName, idx) => (
          <span
            key={idx}
            className="text-xs px-3 py-1 rounded-full bg-slate-800 text-emerald-300 font-medium border border-slate-700 flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            {varName}
          </span>
        ))}
      </div>
    </div>
  );
};
