import React from 'react';
import { IntegratedPestThreat } from '../../types/agronomy.types';
import { Bug, AlertTriangle, ShieldCheck, Stethoscope, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';

interface PestThreatMatrixProps {
  threats: IntegratedPestThreat[];
}

export const PestThreatMatrix: React.FC<PestThreatMatrixProps> = ({ threats }) => {
  const getRiskVariant = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'rose';
      case 'High': return 'amber';
      case 'Medium': return 'sky';
      default: return 'emerald';
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Bug className="w-5 h-5 text-rose-400" />
          Integrated Pest & Disease Predictive Guard (IPM)
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Early threat indicators and verified biological/chemical IPM control protocols
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {threats.map((threat, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4 hover:border-slate-700 transition"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  {threat.threat_type} Vulnerability
                </span>
                <h3 className="font-bold text-base text-slate-100">{threat.threat_name}</h3>
              </div>
              <Badge variant={getRiskVariant(threat.risk_level)}>
                {threat.risk_level} Risk
              </Badge>
            </div>

            {/* Diagnostic Symptoms Checklist */}
            <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
              <div className="font-semibold text-amber-300 flex items-center gap-1.5 text-[11px] uppercase tracking-wider mb-1">
                <Stethoscope className="w-3.5 h-3.5" /> Diagnostic Symptoms
              </div>
              {threat.symptoms.map((symp, sIdx) => (
                <div key={sIdx} className="flex items-start gap-2 text-slate-300">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{symp}</span>
                </div>
              ))}
            </div>

            {/* Preventive Measures */}
            <div className="space-y-1 text-xs">
              <div className="font-semibold text-emerald-400 flex items-center gap-1.5 text-[11px] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Cultural & Biological Prevention
              </div>
              {threat.preventive_measures.map((prev, pIdx) => (
                <div key={pIdx} className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{prev}</span>
                </div>
              ))}
            </div>

            {/* Curative Recipe */}
            <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 text-xs text-rose-200">
              <span className="font-bold text-rose-300 block mb-0.5">Curative Chemical Treatment:</span>
              {threat.curative_treatment}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
