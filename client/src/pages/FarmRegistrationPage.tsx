import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFarms } from '../hooks/useFarms';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { MapPin, FlaskConical, Droplets, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const FarmRegistrationPage: React.FC = () => {
  const { addFarm } = useFarms();
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: 'Green Valley Plot Alpha',
    area: 10.5,
    area_unit: 'acres' as 'acres' | 'hectares',
    latitude: 28.6139,
    longitude: 77.2090,
    elevation_meters: 215,
    soil_type: 'Loamy',
    soil_ph: 6.8,
    organic_carbon_percent: 1.1,
    nitrogen_ppm: 145,
    phosphorus_ppm: 42,
    potassium_ppm: 210,
    electrical_conductivity: 0.9,
    irrigation_source: 'Drip & Borewell',
    water_quality: 'fresh' as 'fresh' | 'moderate' | 'brackish'
  });

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await addFarm(formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to save farm parcel');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Register Land Parcel Baseline</h1>
        <p className="text-xs text-slate-400 mt-1">
          Profile your soil chemistry and water infrastructure for AI-driven precision agronomy
        </p>
      </div>

      {/* Progress Steps Header */}
      <div className="flex items-center justify-between p-4 rounded-2xl glass-card border border-slate-800 text-xs">
        <div className={`flex items-center gap-2 font-semibold ${step >= 1 ? 'text-emerald-400' : 'text-slate-500'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>1</div>
          Parcel Geometry
        </div>
        <div className="h-px w-8 bg-slate-800" />
        <div className={`flex items-center gap-2 font-semibold ${step >= 2 ? 'text-emerald-400' : 'text-slate-500'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>2</div>
          Soil NPK & pH
        </div>
        <div className="h-px w-8 bg-slate-800" />
        <div className={`flex items-center gap-2 font-semibold ${step >= 3 ? 'text-emerald-400' : 'text-slate-500'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>3</div>
          Irrigation Infrastructure
        </div>
      </div>

      <div className="glass-card p-8 rounded-3xl border border-slate-800">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400">
              {error}
            </div>
          )}

          {/* STEP 1: PARCEL GEOMETRY */}
          {step === 1 && (
            <div className="space-y-4">
              <Input
                label="Parcel Name / Field Identifier"
                placeholder="e.g. North Plot - Sector 4"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Total Cultivation Area"
                  type="number"
                  step="0.1"
                  value={formData.area}
                  onChange={(e) => handleChange('area', parseFloat(e.target.value))}
                  required
                />

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Area Unit
                  </label>
                  <select
                    value={formData.area_unit}
                    onChange={(e) => handleChange('area_unit', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="acres">Acres</option>
                    <option value="hectares">Hectares</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Latitude Coordinate"
                  type="number"
                  step="0.0001"
                  value={formData.latitude}
                  onChange={(e) => handleChange('latitude', parseFloat(e.target.value))}
                  icon={<MapPin className="w-4 h-4" />}
                  required
                />

                <Input
                  label="Longitude Coordinate"
                  type="number"
                  step="0.0001"
                  value={formData.longitude}
                  onChange={(e) => handleChange('longitude', parseFloat(e.target.value))}
                  icon={<MapPin className="w-4 h-4" />}
                  required
                />
              </div>

              <Input
                label="Elevation Above Sea Level (Meters)"
                type="number"
                value={formData.elevation_meters}
                onChange={(e) => handleChange('elevation_meters', parseFloat(e.target.value))}
              />

              <Button
                type="button"
                className="w-full mt-4"
                onClick={() => setStep(2)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Proceed to Soil Profiling
              </Button>
            </div>
          )}

          {/* STEP 2: SOIL METRICS */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Primary Soil Texture Classification
                </label>
                <select
                  value={formData.soil_type}
                  onChange={(e) => handleChange('soil_type', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-emerald-500"
                >
                  {['Clay', 'Sandy', 'Silty', 'Peaty', 'Chalky', 'Loamy', 'Black Cotton', 'Red Laterite', 'Alluvial'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Soil pH Level (0 - 14)"
                  type="number"
                  step="0.1"
                  value={formData.soil_ph}
                  onChange={(e) => handleChange('soil_ph', parseFloat(e.target.value))}
                  icon={<FlaskConical className="w-4 h-4" />}
                  required
                />

                <Input
                  label="Organic Carbon (%)"
                  type="number"
                  step="0.1"
                  value={formData.organic_carbon_percent}
                  onChange={(e) => handleChange('organic_carbon_percent', parseFloat(e.target.value))}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Input
                  label="Nitrogen (N ppm)"
                  type="number"
                  value={formData.nitrogen_ppm}
                  onChange={(e) => handleChange('nitrogen_ppm', parseFloat(e.target.value))}
                  required
                />
                <Input
                  label="Phosphorus (P ppm)"
                  type="number"
                  value={formData.phosphorus_ppm}
                  onChange={(e) => handleChange('phosphorus_ppm', parseFloat(e.target.value))}
                  required
                />
                <Input
                  label="Potassium (K ppm)"
                  type="number"
                  value={formData.potassium_ppm}
                  onChange={(e) => handleChange('potassium_ppm', parseFloat(e.target.value))}
                  required
                />
              </div>

              <Input
                label="Electrical Conductivity (EC dS/m)"
                type="number"
                step="0.1"
                value={formData.electrical_conductivity}
                onChange={(e) => handleChange('electrical_conductivity', parseFloat(e.target.value))}
              />

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="secondary" onClick={() => setStep(1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Back
                </Button>
                <Button type="button" className="flex-1" onClick={() => setStep(3)} rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Proceed to Irrigation Setup
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: IRRIGATION INFRASTRUCTURE */}
          {step === 3 && (
            <div className="space-y-4">
              <Input
                label="Primary Irrigation Source"
                placeholder="e.g. Surface Drip & Deep Borewell"
                value={formData.irrigation_source}
                onChange={(e) => handleChange('irrigation_source', e.target.value)}
                icon={<Droplets className="w-4 h-4" />}
                required
              />

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Water Salinity / Quality Benchmark
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['fresh', 'moderate', 'brackish'] as const).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleChange('water_quality', q)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold capitalize border transition ${
                        formData.water_quality === q
                          ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/50'
                          : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {q} Quality
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-800">
                <Button type="button" variant="secondary" onClick={() => setStep(2)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Back
                </Button>
                <Button type="submit" className="flex-1" isLoading={loading} rightIcon={<CheckCircle2 className="w-4 h-4" />}>
                  Complete Parcel Registration
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
