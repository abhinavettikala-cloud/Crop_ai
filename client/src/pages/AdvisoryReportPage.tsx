import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CropAdvisoryRecord } from '../types/agronomy.types';
import { AdvisoryService } from '../services/api';
import { AdvisoryHeroSummary } from '../components/advisory/AdvisoryHeroSummary';
import { NutrientTimeline } from '../components/advisory/NutrientTimeline';
import { PestThreatMatrix } from '../components/advisory/PestThreatMatrix';
import { FinancialProjectionChart } from '../components/advisory/FinancialProjectionChart';
import { ExportPDFButton } from '../components/advisory/ExportPDFButton';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { ArrowLeft, Sparkles, Sprout, ShieldAlert, Droplets, CheckCircle2, RefreshCw } from 'lucide-react';

export const AdvisoryReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [advisory, setAdvisory] = useState<CropAdvisoryRecord | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;
    async function loadAdvisory() {
      try {
        setLoading(true);
        const data = await AdvisoryService.getAdvisory(id!);
        setAdvisory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadAdvisory();
  }, [id]);

  if (loading) {
    return (
      <div className="p-16 text-center text-slate-400 glass-card rounded-3xl">
        <div className="animate-spin w-10 h-10 border-3 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4" />
        <h3 className="font-bold text-slate-200 text-base">Rendering Agronomic Decision Blueprint...</h3>
        <p className="text-xs text-slate-500 mt-1">Parsing Soil pH, NPK ratios & IPM recommendations</p>
      </div>
    );
  }

  if (!advisory || !advisory.advisory_response) {
    return (
      <div className="p-12 text-center glass-card rounded-2xl space-y-4">
        <h2 className="text-xl font-bold text-white">Advisory Report Not Found</h2>
        <Button variant="secondary" onClick={() => navigate('/history')}>
          Back to Advisory History
        </Button>
      </div>
    );
  }

  const payload = advisory.advisory_response;
  const farm = advisory.farm;

  return (
    <div className="space-y-8 pb-12">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <button
          onClick={() => navigate('/history')}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to History Archive
        </button>

        <div className="flex items-center gap-3">
          <ExportPDFButton
            elementId="printable-advisory-report"
            filename={`Advisory_${farm?.name || 'Parcel'}_${advisory.season}`}
          />

          <Button
            size="sm"
            onClick={() => navigate(`/advisor/new?farmId=${advisory.farm_id}`)}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Re-Run Report
          </Button>
        </div>
      </div>

      {/* Printable Report Wrapper Container */}
      <div id="printable-advisory-report" className="space-y-8 p-1 sm:p-2">
        {/* 1. Hero Executive Summary Banner */}
        <AdvisoryHeroSummary
          payload={payload}
          season={advisory.season}
          parcelName={farm?.name || 'Target Parcel'}
        />

        {/* 2. Soil Amendment Plan & Water Strategy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Soil Amendment Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              Soil Health Amendment Plan
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              {payload.soil_amendment_plan.ph_assessment}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Corrective Soil Treatments
              </div>
              {payload.soil_amendment_plan.corrective_actions.map((act, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{act}</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-200">
              <span className="font-bold text-emerald-300 block mb-0.5">Organic Carbon Protocol:</span>
              {payload.soil_amendment_plan.organic_carbon_strategy}
            </div>
          </div>

          {/* Water & Irrigation Strategy */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Droplets className="w-5 h-5 text-sky-400" />
              Irrigation & Water Requirement Strategy
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] text-slate-400 font-medium">Total Water Req.</div>
                <div className="text-xl font-extrabold text-sky-300 mt-0.5">
                  {payload.water_irrigation_strategy.water_requirement_total_mm} <span className="text-xs text-slate-400">mm</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] text-slate-400 font-medium">Schedule Interval</div>
                <div className="text-xl font-extrabold text-slate-100 mt-0.5">
                  Every {payload.water_irrigation_strategy.schedule_frequency_days} Days
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                Critical Crop Growth Irrigation Stages
              </div>
              {payload.water_irrigation_strategy.critical_irrigation_stages.map((stg, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <span>{stg}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 pt-2 border-t border-slate-800 text-xs">
              <div className="font-bold text-slate-300">Water Conservation Guidelines:</div>
              {payload.water_irrigation_strategy.water_saving_recommendations.map((rec, rIdx) => (
                <p key={rIdx} className="text-slate-400 leading-snug">• {rec}</p>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Stage-by-Stage Nutrient Timeline */}
        <NutrientTimeline schedule={payload.nutrient_management_schedule} />

        {/* 4. Integrated Pest Management Matrix */}
        <PestThreatMatrix threats={payload.integrated_pest_disease_management} />

        {/* 5. Financial & Economic Return Waterfall Chart */}
        <FinancialProjectionChart
          financials={payload.financial_and_risk_analysis}
          currency={advisory.currency || 'USD'}
          acreage={farm?.area || 1}
        />

        {/* 6. Alternative Crop Crop Options */}
        {payload.alternative_crop_options && payload.alternative_crop_options.length > 0 && (
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
            <h2 className="text-xl font-bold text-white">Alternative Crop Rotation Candidates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {payload.alternative_crop_options.map((alt, aIdx) => (
                <div key={aIdx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <h3 className="font-bold text-base text-emerald-400">{alt.crop_name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{alt.rationale}</p>
                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-2">
                    <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-300">
                      <span className="font-bold block mb-1">Advantages:</span>
                      {alt.pros.map((p, idx) => <div key={idx}>+ {p}</div>)}
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-amber-300">
                      <span className="font-bold block mb-1">Constraints:</span>
                      {alt.cons.map((c, idx) => <div key={idx}>- {c}</div>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
