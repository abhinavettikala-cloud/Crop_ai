import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { LayoutDashboard, Compass, History, Settings, PlusCircle, HelpCircle } from 'lucide-react';

export const AppLayout: React.FC = () => {
  const location = useLocation();

  const navigationItems = [
    { name: 'Overview Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Advisory Generator', path: '/advisor/new', icon: Compass },
    { name: 'Advisory History', path: '/history', icon: History },
    { name: 'Add Land Parcel', path: '/farms/new', icon: PlusCircle },
    { name: 'System Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        {/* Sidebar for Desktop */}
        <aside className="hidden lg:block w-64 shrink-0 space-y-6">
          <div className="glass-card rounded-2xl p-4 space-y-1">
            <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
              Agronomic Controls
            </div>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>

          <div className="glass-card rounded-2xl p-4 border border-emerald-500/20 bg-emerald-950/10">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs mb-1">
              <HelpCircle className="w-4 h-4" /> Gemini 2.5 Active
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Structured JSON schema compliance active. All advisories are validated with strict pedological and IPM rules.
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        <p>© 2026 AgriMind AI Systems • Powered by Google Gemini 2.5 Pro & Supabase RLS</p>
      </footer>
    </div>
  );
};
