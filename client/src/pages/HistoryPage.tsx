import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdvisory } from '../hooks/useAdvisory';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { History, Search, Sparkles, Trash2, Calendar, ChevronRight, Filter } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const { advisories, loading, removeAdvisory } = useAdvisory();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [seasonFilter, setSeasonFilter] = useState('all');

  const filtered = advisories.filter((a) => {
    const cropName = a.advisory_response?.primary_crop_recommendation?.crop_name || a.intended_crop || '';
    const farmName = a.farm?.name || '';
    const matchesSearch = cropName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          farmName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeason = seasonFilter === 'all' || a.season === seasonFilter;
    return matchesSearch && matchesSeason;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Advisory Report Archive</h1>
          <p className="text-xs text-slate-400 mt-1">Search, compare, and re-export past agricultural decision runs</p>
        </div>

        <Button onClick={() => navigate('/advisor/new')} leftIcon={<Sparkles className="w-4 h-4" />}>
          Run New Advisory
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 w-full">
          <Input
            placeholder="Search by crop name or parcel..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>

        <div className="w-full sm:w-auto">
          <select
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value)}
            className="w-full sm:w-auto bg-slate-900 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2.5"
          >
            <option value="all">All Seasons</option>
            <option value="Kharif (Monsoon)">Kharif (Monsoon)</option>
            <option value="Rabi (Winter)">Rabi (Winter)</option>
            <option value="Zaid (Summer)">Zaid (Summer)</option>
          </select>
        </div>
      </div>

      {/* Advisories Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 glass-card rounded-2xl">
          <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto mb-3" />
          Loading advisory history archive...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center glass-card rounded-2xl space-y-3">
          <History className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-bold text-slate-200">No Advisory Reports Found</h3>
          <p className="text-xs text-slate-400">Try adjusting your search query or run a new AI advisory.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((advisory) => {
            const crop = advisory.advisory_response?.primary_crop_recommendation;
            return (
              <div
                key={advisory.id}
                onClick={() => navigate(`/advisor/${advisory.id}`)}
                className="glass-card hover:border-emerald-500/40 p-6 rounded-2xl border border-slate-800 cursor-pointer transition space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        {advisory.season}
                      </span>
                      <h3 className="font-bold text-lg text-white">
                        {crop?.crop_name || advisory.intended_crop || 'Advisory'}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Parcel: <span className="text-slate-200 font-semibold">{advisory.farm?.name || 'Registered Parcel'}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xl font-extrabold text-emerald-400">
                        {advisory.overall_suitability_score}%
                      </span>
                      <div className="text-[9px] text-slate-500 uppercase">Suitability</div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mt-3 leading-snug">
                    {advisory.advisory_response?.executive_summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                  <span className="text-slate-500 font-mono flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(advisory.created_at).toLocaleDateString()}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Delete this advisory record?')) {
                          removeAdvisory(advisory.id);
                        }
                      }}
                      className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
                      title="Delete Record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      View Report <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
