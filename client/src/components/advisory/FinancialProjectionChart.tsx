import React from 'react';
import { FinancialAndRiskAnalysis } from '../../types/agronomy.types';
import { DollarSign, TrendingUp, AlertTriangle, PieChart as PieIcon } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie
} from 'recharts';

interface FinancialProjectionChartProps {
  financials: FinancialAndRiskAnalysis;
  currency?: string;
  acreage?: number;
}

export const FinancialProjectionChart: React.FC<FinancialProjectionChartProps> = ({
  financials,
  currency = 'USD',
  acreage = 1
}) => {
  const cost = financials.estimated_cost_of_cultivation_per_acre;
  const revenue = financials.estimated_gross_revenue_per_acre;
  const profit = financials.projected_net_profit_per_acre;

  // Data for Waterfall Bar Chart
  const overviewData = [
    { name: 'Cost / Acre', amount: cost, fill: '#f43f5e' },
    { name: 'Revenue / Acre', amount: revenue, fill: '#0ea5e9' },
    { name: 'Net Profit / Acre', amount: profit, fill: '#22c55e' },
  ];

  // Data for Cost Breakdown Pie
  const cb = financials.cost_breakdown;
  const pieData = [
    { name: 'Seeds', value: cb.seeds_cost, color: '#10b981' },
    { name: 'Fertilizers', value: cb.fertilizers_cost, color: '#3b82f6' },
    { name: 'Crop Protection', value: cb.crop_protection_cost, color: '#f59e0b' },
    { name: 'Labor & Machinery', value: cb.labor_and_machinery, color: '#8b5cf6' },
    { name: 'Irrigation & Utilities', value: cb.irrigation_and_utilities, color: '#06b6d4' }
  ];

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          Financial & Economic Risk Model
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Per-acre cost waterfall, breakeven benchmarks, and climate contingency mitigation
        </p>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30">
          <div className="text-xs text-rose-300 font-medium">Est. Cost / Acre</div>
          <div className="text-2xl font-extrabold text-white mt-1">
            {currency} ${cost}
          </div>
          <div className="text-[11px] text-rose-400/80 mt-1">
            Total Field Input: ${cost * acreage} ({acreage} Acres)
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-sky-950/20 border border-sky-500/30">
          <div className="text-xs text-sky-300 font-medium">Gross Revenue / Acre</div>
          <div className="text-2xl font-extrabold text-white mt-1">
            {currency} ${revenue}
          </div>
          <div className="text-[11px] text-sky-400/80 mt-1">
            Total Output: ${revenue * acreage}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40">
          <div className="text-xs text-emerald-300 font-medium">Projected Net Profit / Acre</div>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">
            {currency} ${profit}
          </div>
          <div className="text-[11px] text-emerald-300/80 mt-1">
            Total Net Return: ${(profit * acreage).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        {/* Bar Chart Overview */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Economic Return Breakdown (Per Acre)
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overviewData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any) => [`$${value}`, 'Amount']}
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {overviewData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Allocation Pie */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <PieIcon className="w-3.5 h-3.5 text-emerald-400" /> Input Expense Distribution
          </div>
          <div className="h-60 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`pie-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any) => [`$${value}`, 'Cost/Acre']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Primary Climate & Market Risk Matrix */}
      <div className="space-y-3 pt-2">
        <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5" /> Risk Contingency & Mitigation Strategies
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {financials.primary_risks.map((risk, rIdx) => (
            <div key={rIdx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs space-y-1.5">
              <div className="font-bold text-amber-200">Risk Vector: {risk.risk_factor}</div>
              <div className="text-slate-300 leading-snug">
                <span className="font-semibold text-emerald-400">Mitigation Protocol: </span>
                {risk.mitigation_strategy}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
