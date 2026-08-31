import React from 'react';
import { DEMOGRAPHIC_STATS } from '../data/mockData';
import { Users, AlertTriangle, HeartPulse, Sparkles, UserCheck } from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const DemographicsView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <Users className="w-5 h-5 text-sky-600" />
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Patient Demographics & Behavioral Trends
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Analyzing age and gender distribution across 50,240 appointments to detect cancellation drivers.
          </p>
        </div>

        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs max-w-sm">
          <p className="font-bold text-rose-800 flex items-center space-x-1">
            <AlertTriangle className="w-4 h-4 text-rose-600 inline" />
            <span>Young Adult Cancellation Spike</span>
          </p>
          <p className="text-rose-700 text-[11px] mt-0.5">
            Patients aged 18-35 experience a <strong>12.8% cancellation rate</strong> due to work schedule conflicts.
          </p>
        </div>
      </div>

      {/* Grid of Demographic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {DEMOGRAPHIC_STATS.map((demo) => {
          const malePct = Math.round((demo.maleCount / demo.totalPatients) * 100);
          const femalePct = 100 - malePct;

          return (
            <div
              key={demo.ageGroup}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:border-sky-300 transition-all"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{demo.ageGroup}</h3>
              <p className="text-2xl font-extrabold text-slate-900 mb-3">
                {demo.totalPatients.toLocaleString()}{' '}
                <span className="text-xs font-normal text-slate-500">patients</span>
              </p>

              <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-500">Cancellation Rate:</span>
                  <span className={`font-bold ${demo.cancellationRate > 10 ? 'text-rose-600' : 'text-slate-800'}`}>
                    {demo.cancellationRate}%
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Top Dept:</span>
                  <span className="font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                    {demo.topDepartment}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Avg Spend:</span>
                  <span className="font-extrabold text-emerald-600">${demo.avgSpend}</span>
                </div>

                <div className="pt-2">
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1 font-medium">
                    <span>Male {malePct}%</span>
                    <span>Female {femalePct}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden flex">
                    <div className="bg-sky-600 h-2" style={{ width: `${malePct}%` }} />
                    <div className="bg-pink-500 h-2" style={{ width: `${femalePct}%` }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Chart */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-1">
          Male vs Female Patient Volume Across Age Groups
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Adult (36-55) and Senior (56-75) age brackets represent the largest clinical patient volume
        </p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEMOGRAPHIC_STATS} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="ageGroup" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="maleCount" name="Male Patients" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="femaleCount" name="Female Patients" fill="#ec4899" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
