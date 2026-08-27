import React, { useState } from 'react';
import { NutrientStage } from '../../types/agronomy.types';
import { Leaf, Beaker, CheckCircle, Clock } from 'lucide-react';

interface NutrientTimelineProps {
  schedule: NutrientStage[];
}

export const NutrientTimeline: React.FC<NutrientTimelineProps> = ({ schedule }) => {
  const [activeTab, setActiveTab] = useState<'both' | 'inorganic' | 'organic'>('both');

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
      {/* Header and Mode Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-400" />
            Nutrient & Fertilizer Management Schedule
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Stage-by-stage nutrient application roadmap calibrated for optimum biomass yield
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('both')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'both' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            All Formulations
          </button>
          <button
            onClick={() => setActiveTab('inorganic')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'inorganic' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Inorganic Only
          </button>
          <button
            onClick={() => setActiveTab('organic')}
            className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'organic' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Organic Alternatives
          </button>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
        {schedule.map((stage, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Node Icon */}
            <div className="absolute -left-6 sm:-left-8 top-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-900 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 font-bold text-xs shadow-md">
              {idx + 1}
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
                <h3 className="font-bold text-base text-slate-100">{stage.growth_stage}</h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-mono font-medium flex items-center gap-1.5 border border-slate-700">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  {stage.timing_days_from_sowing}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Inorganic Formulations */}
                {(activeTab === 'both' || activeTab === 'inorganic') && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Beaker className="w-3.5 h-3.5" /> Inorganic Nutrient Doses
                    </div>
                    {stage.inorganic_fertilizers.map((item, fIdx) => (
                      <div key={fIdx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs space-y-1">
                        <div className="flex justify-between font-bold text-slate-200">
                          <span>{item.fertilizer_name}</span>
                          <span className="text-emerald-400 font-mono">{item.dosage_per_acre}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Method: {item.method_of_application}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Organic Alternatives */}
                {(activeTab === 'both' || activeTab === 'organic') && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Leaf className="w-3.5 h-3.5" /> Sustainable Bio Alternatives
                    </div>
                    {stage.organic_alternatives.map((item, oIdx) => (
                      <div key={oIdx} className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs space-y-1">
                        <div className="flex justify-between font-bold text-emerald-200">
                          <span>{item.substance_name}</span>
                          <span className="text-emerald-400 font-mono">{item.dosage_per_acre}</span>
                        </div>
                        <p className="text-[11px] text-emerald-300/80">Benefit: {item.benefits}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
