import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useFarms } from '../hooks/useFarms';
import { useAdvisory } from '../hooks/useAdvisory';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Sparkles, Sprout, DollarSign, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';

export const AdvisoryWizardPage: React.FC = () => {
  const { farms, loading: loadingFarms } = useFarms();
  const { generateNewAdvisory, generating, error } = useAdvisory();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedFarmId, setSelectedFarmId] = useState<string>('');
  const [season, setSeason] = useState<'Kharif (Monsoon)' | 'Rabi (Winter)' | 'Zaid (Summer)' | 'Spring' | 'Autumn' | 'Year-Round'>('Kharif (Monsoon)');
  const [intendedCrop, setIntendedCrop] = useState<string>('Maize / Corn');
  const [objective, setObjective] = useState<'Maximize Yield' | 'Minimize Cost' | 'Soil Remediation' | 'Organic Certification' | 'Balanced Profitability'>('Maximize Yield');
  const [budget, setBudget] = useState<number>(450);
  const [currency, setCurrency] = useState<string>('USD');
  const [specificRisks, setSpecificRisks] = useState<string>('Forecasted early monsoon dry spell and history of aphid infestation');

  useEffect(() => {
    const queryFarmId = searchParams.get('farmId');
    if (queryFarmId) {
      setSelectedFarmId(queryFarmId);
    } else if (farms.length > 0) {
      setSelectedFarmId(farms[0].id);
    }
  }, [farms, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFarmId) {
      alert('Please select or register a farm parcel first.');
      return;
    }

    try {
      const result = await generateNewAdvisory({
        farm_id: selectedFarmId,
        season,
        intended_crop: intendedCrop,
        farming_objective: objective,
        budget_allocated: budget,
        currency,
        specific_risks: specificRisks
      });

      navigate(`/advisor/${result.id}`);
    } catch (err) {
      console.error('Advisory generation error:', err);
    }
  };

  if (loadingFarms) {
    return (
      <div className="p-12 text-center text-slate-400 glass-card rounded-2xl">
        <Loader2 className="animate-spin w-8 h-8 text-emerald-500 mx-auto mb-3" />
        Loading farm parcels...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Powered by Gemini 2.5 Pro Engine
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Generate Crop Advisory Report</h1>
        <p className="text-xs text-slate-400 mt-1">
          Synthesize soil NPK chemistry, seasonal weather models, and market targets into a rigid agronomic plan
        </p>
      </div>

      <div className="glass-card p-8 rounded-3xl border border-slate-800">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400">
              {error}
            </div>
          )}

          {/* Target Farm Parcel Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5 text-emerald-400" /> Select Target Farm Parcel
            </label>
            {farms.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>No farms registered yet.</span>
                <button
                  type="button"
                  onClick={() => navigate('/farms/new')}
                  className="text-emerald-400 font-semibold hover:underline"
                >
                  + Add Parcel
                </button>
              </div>
            ) : (
              <select
                value={selectedFarmId}
                onChange={(e) => setSelectedFarmId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-emerald-500"
              >
                {farms.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.area} {f.area_unit} • {f.soil_type} Soil • pH {f.soil_ph})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Cultivation Season */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Target Cultivation Season
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                'Kharif (Monsoon)',
                'Rabi (Winter)',
                'Zaid (Summer)',
                'Spring',
                'Autumn',
                'Year-Round'
              ].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeason(s as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    season === s
                      ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/50'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Intended Crop */}
          <Input
            label="Intended / Preferred Crop (Optional)"
            placeholder="e.g. Maize, Cotton, Soybean, Wheat, or Leave Blank for AI Best Fit"
            value={intendedCrop}
            onChange={(e) => setIntendedCrop(e.target.value)}
            helperText="Leave blank if you want Gemini 2.5 to evaluate best fit solely based on NPK & pH balance."
          />

          {/* Farming Objective */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Primary Farming Objective
            </label>
            <select
              value={objective}
              onChange={(e) => setObjective(e.target.value as any)}
              className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Maximize Yield">Maximize Biomass & Grain Yield</option>
              <option value="Minimize Cost">Minimize Chemical Input Costs</option>
              <option value="Soil Remediation">Soil pH & Carbon Remediation</option>
              <option value="Organic Certification">100% Organic Bio-Farming</option>
              <option value="Balanced Profitability">Balanced Profitability & Risk Mitigation</option>
            </select>
          </div>

          {/* Budget */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <Input
                label="Allocated Input Budget Per Acre"
                type="number"
                value={budget}
                onChange={(e) => setBudget(parseFloat(e.target.value))}
                icon={<DollarSign className="w-4 h-4" />}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="INR">INR (₹)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          {/* Specific Risk Context */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Specific Field Risks / Past Pest History
            </label>
            <textarea
              rows={3}
              value={specificRisks}
              onChange={(e) => setSpecificRisks(e.target.value)}
              placeholder="e.g. Previous armyworm outbreaks, poor field drainage, expected drought spell..."
              className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full mt-4"
            isLoading={generating}
            rightIcon={<ArrowRight className="w-5 h-5" />}
          >
            {generating ? 'Executing Gemini 2.5 Reasoning Pipeline...' : 'Generate Agronomic Advisory'}
          </Button>
        </form>
      </div>
    </div>
  );
};
