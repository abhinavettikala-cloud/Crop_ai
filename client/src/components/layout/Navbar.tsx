import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, User, LogOut, PlusCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, signOut, isDevMode } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-white tracking-tight">AgriMind</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono font-semibold border border-emerald-500/30">AI 2.5</span>
              </div>
              <p className="text-[10px] text-slate-400 -mt-1 font-medium">Precision Agronomic Decision Engine</p>
            </div>
          </Link>

          {/* User Controls */}
          {user ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/farms/new')}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 text-emerald-400 hover:bg-slate-700 border border-slate-700 transition"
              >
                <PlusCircle className="w-4 h-4" /> Add Parcel
              </button>

              <button
                onClick={() => navigate('/advisor/new')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/20 transition"
              >
                <Sparkles className="w-4 h-4" /> Run Advisory
              </button>

              <div className="h-6 w-px bg-slate-800 hidden sm:block" />

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-bold text-xs">
                  {user.full_name?.charAt(0).toUpperCase() || 'F'}
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-xs font-medium text-slate-200">{user.full_name}</div>
                  <div className="text-[10px] text-slate-400 capitalize">{user.role} {isDevMode && '• Dev Mode'}</div>
                </div>
                <button
                  onClick={signOut}
                  title="Sign Out"
                  className="text-slate-400 hover:text-rose-400 transition p-1"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-xs font-semibold px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-lg shadow-emerald-600/20"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
