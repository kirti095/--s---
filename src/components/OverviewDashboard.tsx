import React from 'react';
import { motion } from 'motion/react';
import { 
  MONTHLY_TRENDS, 
  DEPARTMENT_SUMMARIES, 
  PAYMENT_METHODS_SUMMARY, 
  DEMOGRAPHIC_STATS 
} from '../data/mockData';
import { ViewTab } from '../types';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar, 
  Cell, 
  PieChart, 
  Pie, 
  Legend 
} from 'recharts';
import { 
  HeartPulse, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Building2
} from 'lucide-react';

interface OverviewDashboardProps {
  onSelectTab: (tab: ViewTab) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ onSelectTab }) => {
  // Color palette for pie chart
  const PIE_COLORS = ['#0284c7', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6">
      {/* Executive Key Finding Banner with Hero Image Background */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-xl border border-slate-800 relative overflow-hidden group"
      >
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hospital_analytics_hero_1784989114582.jpg" 
            alt="Hospital Analytics Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25 mix-blend-luminosity scale-105 group-hover:scale-100 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-slate-950/80" />
        </div>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 text-[10px] font-bold bg-sky-500 text-white rounded-md tracking-widest uppercase shadow-md shadow-sky-500/30">
                Executive Brief
              </span>
              <span className="text-xs text-slate-300 font-medium">
                Analysis of 50,240 Appointments & 25,480 Transactions
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectTab('scenario')}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-xl shadow-lg shadow-sky-600/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch What-If Scenario Model</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-2">
            Cardiology Patient Load & 10% Cancellation Insights
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-800 text-xs">
            <div className="flex items-start space-x-2.5">
              <div className="p-1.5 bg-rose-500/20 text-rose-400 rounded-lg mt-0.5">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-rose-200 uppercase tracking-wider text-[11px]">10.2% Cancellation Bottleneck</p>
                <p className="text-slate-400 mt-0.5">
                  5,124 cancelled appointments identified. Peak cancellations occur in August (11.7%) and among Young Adults (12.8%).
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-2.5">
              <div className="p-1.5 bg-sky-500/20 text-sky-400 rounded-lg mt-0.5">
                <HeartPulse className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-sky-200 uppercase tracking-wider text-[11px]">Cardiology High Load (28.5%)</p>
                <p className="text-slate-400 mt-0.5">
                  14,318 appointments in Cardiology cause 38-minute wait times. Adding 2 specialists reduces scheduling conflicts by 32%.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-2.5">
              <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-emerald-200 uppercase tracking-wider text-[11px]">+45% Decision Efficiency Gain</p>
                <p className="text-slate-400 mt-0.5">
                  Power BI DAX-driven measures streamlined hospital resource allocation, enabling automated daily staffing decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Row 1 Charts: Monthly Appointment Trends & Department Load */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Trend Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Monthly Appointment Traffic & Cancellation Trends
                </h3>
                <p className="text-xs text-slate-500">
                  Completed vs Cancelled Appointments across 12 Months
                </p>
              </div>
              <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                10.2% Annual Avg
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0.05}/>
                    </linearGradient>
                    <linearGradient id="colorCancelled" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                    formatter={(val: number | string | Array<number | string> | undefined, name: string | number | undefined) => [
                      val ?? 0,
                      name === 'completed' ? 'Completed Appts' : name === 'cancelled' ? 'Cancelled Appts' : name
                    ]}
                  />
                  <Area type="monotone" dataKey="completed" stroke="#0284c7" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCompleted)" />
                  <Area type="monotone" dataKey="cancelled" stroke="#f43f5e" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCancelled)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-sky-600 inline-block" />
                <span className="font-semibold text-slate-700">Completed Appts</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                <span className="font-semibold text-slate-700">Cancelled Appts (Peak in Aug)</span>
              </span>
            </div>
            <button
              onClick={() => onSelectTab('overview')}
              className="text-sky-600 font-bold hover:underline"
            >
              Drill-through Monthly Log &rarr;
            </button>
          </div>
        </div>

        {/* Department Patient Load Bar Chart */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Department Patient Volume Distribution
                </h3>
                <p className="text-xs text-slate-500">
                  Cardiology leads all 7 hospital departments (14.3K)
                </p>
              </div>
              <button
                onClick={() => onSelectTab('departments')}
                className="text-xs text-sky-600 font-bold hover:underline"
              >
                View Details
              </button>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEPARTMENT_SUMMARIES} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} />
                  <YAxis dataKey="department" type="category" tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }} axisLine={false} width={100} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                    formatter={(val: number | string | Array<number | string> | undefined) => [`${(val ?? 0).toLocaleString()} appointments`, 'Volume']}
                  />
                  <Bar dataKey="totalAppointments" radius={[0, 6, 6, 0]}>
                    {DEPARTMENT_SUMMARIES.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.department === 'Cardiology' ? '#0284c7' : entry.color}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Cardiology Patient Load: 28.5% of Hospital Total</span>
            <span className="text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-md">38 min avg wait</span>
          </div>
        </div>
      </div>

      {/* Healthcare Protection & Patient Safety Spotlight Card */}
      <motion.div
        whileHover={{ scale: 1.005 }}
        className="bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 text-white rounded-2xl p-5 border border-slate-800 shadow-md grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div className="md:col-span-4 h-40 sm:h-48 rounded-xl overflow-hidden relative shadow-inner border border-slate-700/80">
          <img 
            src="/src/assets/images/healthcare_protection_banner_1784989099824.jpg" 
            alt="Healthcare Protection & Patient Safety"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-md text-sky-400 font-bold text-[10px] px-2.5 py-1 rounded-md border border-slate-700/80 uppercase tracking-wider">
            Patient Protection Guarantee
          </div>
        </div>

        <div className="md:col-span-8 space-y-3">
          <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span>Cardiology Emergency & Insurance Protection Shield</span>
          </div>
          <h3 className="text-xl font-extrabold text-white tracking-tight">
            100% Emergency Coverage & Automated Claim Settlement Protocol
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Our SQL database tracks over 11,880 insurance claim transactions totaling $5.84M. Integrating SMS reminders and lead time capping reduces unserved cardiac emergencies by 45% while guaranteeing zero claim drops.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs">
            <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold px-3 py-1 rounded-lg">
              94.2% Claim Approval Speed
            </span>
            <span className="bg-sky-500/10 border border-sky-500/20 text-sky-300 font-bold px-3 py-1 rounded-lg">
              $5.84M Insured Billing Tracked
            </span>
            <span className="bg-amber-500/10 border border-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded-lg">
              Cardiology Queue Capped at 20 min
            </span>
          </div>
        </div>
      </motion.div>

      {/* Row 2: Financial Transactions Breakdown & Demographics Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Payment Methods Dominance */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                25K+ Transactions: Payment Gateway Strategy
              </h3>
              <p className="text-xs text-slate-500">
                Cash (38.2%) & Insurance (46.8%) dominate total billing ($12.48M)
              </p>
            </div>
            <button
              onClick={() => onSelectTab('financials')}
              className="text-xs text-sky-600 font-bold hover:underline"
            >
              Financial Studio &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PAYMENT_METHODS_SUMMARY}
                    dataKey="amount"
                    nameKey="paymentMethod"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {PAYMENT_METHODS_SUMMARY.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                    formatter={(val: number | string | Array<number | string> | undefined) => [`$${((Number(val) || 0) / 1000000).toFixed(2)}M`, 'Total Revenue']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="md:col-span-6 space-y-2 text-xs">
              {PAYMENT_METHODS_SUMMARY.map((item, idx) => (
                <div key={item.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                    />
                    <div>
                      <p className="font-bold text-slate-800">{item.paymentMethod}</p>
                      <p className="text-[11px] text-slate-500">{item.transactionCount.toLocaleString()} txns</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-slate-900">${(item.amount / 1000000).toFixed(2)}M</p>
                    <p className="text-[11px] font-bold text-sky-600">{item.percentageShare}% share</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Demographics Overview Card */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Patient Demographics & Cancellation Variance
                </h3>
                <p className="text-xs text-slate-500">
                  Young Adults (18-35) suffer highest cancellations (12.8%)
                </p>
              </div>
              <button
                onClick={() => onSelectTab('demographics')}
                className="text-xs text-sky-600 font-bold hover:underline"
              >
                Demographics View &rarr;
              </button>
            </div>

            <div className="space-y-2.5">
              {DEMOGRAPHIC_STATS.map((demo) => (
                <div key={demo.ageGroup} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{demo.ageGroup}</span>
                    <span className="text-slate-500">
                      {demo.totalPatients.toLocaleString()} patients &bull;{' '}
                      <span className={demo.cancellationRate > 10 ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                        {demo.cancellationRate}% cancel rate
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden flex">
                    <div
                      className="bg-sky-600 h-2 rounded-l-full"
                      style={{ width: `${(demo.maleCount / demo.totalPatients) * 100}%` }}
                      title={`Male: ${demo.maleCount}`}
                    />
                    <div
                      className="bg-pink-500 h-2 rounded-r-full"
                      style={{ width: `${(demo.femaleCount / demo.totalPatients) * 100}%` }}
                      title={`Female: ${demo.femaleCount}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-sky-600 rounded-full inline-block" />
              <span className="font-semibold text-slate-700">Male</span>
              <span className="w-2.5 h-2.5 bg-pink-500 rounded-full inline-block ml-2" />
              <span className="font-semibold text-slate-700">Female</span>
            </span>
            <span className="font-semibold text-slate-700">Top Dept in Adults: Cardiology & Orthopedics</span>
          </div>
        </div>
      </div>
    </div>
  );
};
