import React from 'react';
import { motion } from 'motion/react';
import { 
  CalendarCheck, 
  XCircle, 
  HeartPulse, 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  ArrowUpRight
} from 'lucide-react';
import { ViewTab } from '../types';

interface KpiSectionProps {
  onSelectTab: (tab: ViewTab) => void;
}

export const KpiSection: React.FC<KpiSectionProps> = ({ onSelectTab }) => {
  const kpis = [
    {
      title: 'Total Appointments',
      value: '50,240',
      subtitle: '83.2% Completed (41,800)',
      badge: '+12% vs LY',
      badgeType: 'success',
      icon: CalendarCheck,
      iconBg: 'bg-sky-100 text-sky-700',
      tabTarget: 'appointments' as ViewTab,
      daxMeasure: '[Total Appointments]',
    },
    {
      title: 'Cancellation Rate',
      value: '10.2%',
      subtitle: '5,124 Cancellations (10% Flag)',
      badge: '-2.4% Target',
      badgeType: 'warning',
      icon: XCircle,
      iconBg: 'bg-rose-100 text-rose-700',
      tabTarget: 'overview' as ViewTab,
      daxMeasure: '[Cancellation Rate %]',
      highlight: true,
    },
    {
      title: 'Cardiology Patient Load',
      value: '28.5%',
      subtitle: '14,318 Appts &bull; 38 min Avg Wait',
      badge: 'Highest Dept Traffic',
      badgeType: 'info',
      icon: HeartPulse,
      iconBg: 'bg-purple-100 text-purple-700',
      tabTarget: 'departments' as ViewTab,
      daxMeasure: '[Cardiology Load %]',
    },
    {
      title: 'Net Hospital Revenue',
      value: '$12.485M',
      subtitle: 'Completed Appts & Diagnostics',
      badge: '+8.4% YoY Growth',
      badgeType: 'success',
      icon: DollarSign,
      iconBg: 'bg-emerald-100 text-emerald-700',
      tabTarget: 'financials' as ViewTab,
      daxMeasure: '[Net Revenue]',
    },
    {
      title: 'Revenue Mix (Cash)',
      value: '38.0%',
      subtitle: 'vs 47% Insurance Share',
      badge: 'Payment Mix',
      badgeType: 'info',
      icon: CreditCard,
      iconBg: 'bg-amber-100 text-amber-700',
      tabTarget: 'financials' as ViewTab,
      daxMeasure: '[Cash & Insurance Share %]',
    },
    {
      title: 'Efficiency Gain',
      value: '+45.0%',
      subtitle: 'Power BI Dashboard Impact',
      badge: 'Stakeholder KPI',
      badgeType: 'sky',
      icon: TrendingUp,
      iconBg: 'bg-sky-500 text-white shadow-md shadow-sky-500/30',
      tabTarget: 'dax_sql' as ViewTab,
      daxMeasure: '[Decision Efficiency Gain %]',
      borderAccent: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6"
    >
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectTab(kpi.tabTarget)}
            className={`bg-white rounded-2xl p-5 border transition-all duration-200 cursor-pointer shadow-xs hover:shadow-lg group relative overflow-hidden flex flex-col justify-between ${
              kpi.borderAccent
                ? 'border-slate-100 border-l-4 border-l-sky-500'
                : kpi.highlight
                ? 'border-rose-300 ring-2 ring-rose-500/10'
                : 'border-slate-100 hover:border-sky-300'
            }`}
          >
            {/* Top Row: Icon & Badge */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2.5 rounded-xl ${kpi.iconBg} transition-transform group-hover:scale-110`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                    kpi.badgeType === 'success'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : kpi.badgeType === 'warning'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : kpi.badgeType === 'sky'
                      ? 'bg-sky-50 text-sky-700 border border-sky-200 font-extrabold'
                      : 'bg-sky-50 text-sky-700 border border-sky-200'
                  }`}
                >
                  {kpi.badge}
                </span>
              </div>

              {/* Main Value & Title */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  {kpi.title}
                </p>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-1">
                  {kpi.value}
                </h3>
                <p
                  className="text-xs text-slate-500 font-medium line-clamp-1"
                  dangerouslySetInnerHTML={{ __html: kpi.subtitle }}
                />
              </div>
            </div>

            {/* Footer DAX Reference tag */}
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>DAX: {kpi.daxMeasure}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
