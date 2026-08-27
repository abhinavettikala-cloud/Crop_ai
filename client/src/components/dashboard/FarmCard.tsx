import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FarmParcel } from '../../types/agronomy.types';
import { MapPin, Droplets, Mountain, ChevronRight, Sparkles, Trash2 } from 'lucide-react';
import { SoilHealthMeter } from './SoilHealthMeter';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

interface FarmCardProps {
  farm: FarmParcel;
  onDelete?: (id: string) => void;
}

export const FarmCard: React.FC<FarmCardProps> = ({ farm, onDelete }) => {
  const navigate = useNavigate();

  return (
    <Card hoverable className="flex flex-col justify-between space-y-4">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-100 group-hover:text-emerald-400 transition">
              {farm.name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {farm.latitude.toFixed(2)}°, {farm.longitude.toFixed(2)}°
              </span>
              <span>•</span>
              <span className="font-semibold text-slate-300">
                {farm.area} {farm.area_unit}
              </span>
            </div>
          </div>

          <Badge variant="emerald">{farm.soil_type}</Badge>
        </div>

        {/* Irrigation and Water */}
        <div className="grid grid-cols-2 gap-2 mt-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Droplets className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">{farm.irrigation_source}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Mountain className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{farm.elevation_meters ? `${farm.elevation_meters}m Elev.` : 'Flat Terrain'}</span>
          </div>
        </div>
      </div>

      {/* Soil Health Preview */}
      <div className="pt-2 border-t border-slate-800/60">
        <SoilHealthMeter
          ph={farm.soil_ph}
          n={farm.nitrogen_ppm}
          p={farm.phosphorus_ppm}
          k={farm.potassium_ppm}
          ec={farm.electrical_conductivity}
          compact
        />
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
        <button
          onClick={() => navigate(`/advisor/new?farmId=${farm.id}`)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-500/30 transition"
        >
          <Sparkles className="w-3.5 h-3.5" /> Generate Advisory
        </button>

        <div className="flex items-center gap-2">
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Delete parcel "${farm.name}"?`)) {
                  onDelete(farm.id);
                }
              }}
              title="Delete Parcel"
              className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => navigate(`/farms/${farm.id}`)}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Card>
  );
};
