import React from 'react';
import { DEPARTMENT_SUMMARIES } from '../data/mockData';
import { 
  Building2, 
  HeartPulse, 
  Clock, 
  BedDouble, 
  AlertCircle, 
  UserPlus, 
  CheckCircle, 
  ChevronRight,
  TrendingUp,
  Sliders
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Cell 
} from 'recharts';

interface DepartmentLoadViewProps {
  onSelectDepartmentFilter: (dept: string) => void;
  onNavigateToScenario: () => void;
}

export const DepartmentLoadView: React.FC<DepartmentLoadViewProps> = ({
  onSelectDepartmentFilter,
  onNavigateToScenario,
}) => {
  const cardiology = DEPARTMENT_SUMMARIES.find((d) => d.department === 'Cardiology')!;

  return (
    <div className="space-y-6">
      {/* Featured Header Card: Cardiology Focus */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white rounded-xl p-6 shadow-md border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="p-1.5 bg-blue-500/20 text-blue-300 rounded-md border border-blue-500/30">
                <HeartPulse className="w-5 h-5 text-blue-400" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Primary Bottleneck Identified
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              Cardiology Department Load Analysis & Resource Allocation
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Cardiology drives <strong className="text-white font-bold">14,318 appointments</strong> (28.5% of hospital total) generating <strong className="text-emerald-400 font-bold">$4.21M in revenue</strong>. High patient load creates an average wait time of <strong className="text-amber-300 font-bold">38 minutes</strong> and an 88.4% bed occupancy rate, leading to scheduling conflicts during peak morning hours.
            </p>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-xs p-4 rounded-xl border border-slate-700 space-y-3 min-w-[280px]">
            <div className="flex justify-between items-center text-xs text-slate-300 border-b border-slate-700/80 pb-2">
              <span>Wait Time Benchmark</span>
              <span className="font-mono text-amber-400 font-bold">38 mins (Target: 25)</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-300 border-b border-slate-700/80 pb-2">
              <span>Bed Occupancy Rate</span>
              <span className="font-mono text-rose-400 font-bold">88.4% (Critical)</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-300 pb-1">
              <span>Active Cardiology Doctors</span>
              <span className="font-mono text-blue-300 font-bold">6 Physicians</span>
            </div>
            <button
              onClick={onNavigateToScenario}
              className="w-full mt-2 py-2 px-3 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors flex items-center justify-center space-x-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Simulate Adding +2 Doctors &rarr;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Department Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Hospital Departments Overview</h3>
            <p className="text-xs text-slate-500">
              Click any department card to apply a global Power BI filter
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {DEPARTMENT_SUMMARIES.map((dept) => {
            const isCardiology = dept.department === 'Cardiology';
            return (
              <div
                key={dept.department}
                onClick={() => onSelectDepartmentFilter(dept.department)}
                className={`bg-white rounded-xl p-5 border transition-all duration-200 cursor-pointer hover:shadow-md flex flex-col justify-between group ${
                  isCardiology
                    ? 'border-blue-400 ring-2 ring-blue-500/10'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: dept.color }}
                    />
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {dept.doctorsCount} Doctors
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                    {dept.department}
                  </h4>
                  <p className="text-xs text-slate-500 mb-3">Top Physician: {dept.topDoctor}</p>

                  <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Total Appointments:</span>
                      <span className="font-extrabold text-slate-900">{dept.totalAppointments.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Cancellation Rate:</span>
                      <span className={`font-bold ${dept.cancellationRate > 10 ? 'text-rose-600' : 'text-slate-800'}`}>
                        {dept.cancellationRate}% ({dept.cancelled.toLocaleString()})
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Avg Wait Time:</span>
                      <span className={`font-bold ${dept.avgWaitTimeMinutes > 30 ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {dept.avgWaitTimeMinutes} mins
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Bed Occupancy:</span>
                      <span className="font-semibold text-slate-800">{dept.bedOccupancyRate}%</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Revenue Generated:</span>
                      <span className="font-bold text-emerald-600">${(dept.revenue / 1000000).toFixed(2)}M</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:underline">
                  <span>Filter Dashboard</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wait Times & Bed Occupancy Comparison Chart */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-1">
          Wait Time (Minutes) vs Bed Occupancy Rate (%)
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Cardiology exhibits the highest wait times and bed utilization across all facilities
        </p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DEPARTMENT_SUMMARIES} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="department" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
              />
              <Bar dataKey="avgWaitTimeMinutes" name="Avg Wait (Mins)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="bedOccupancyRate" name="Bed Occupancy (%)" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
