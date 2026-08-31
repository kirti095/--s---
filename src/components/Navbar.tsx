import React from 'react';
import { ViewTab, FilterState } from '../types';
import { motion } from 'motion/react';
import { 
  Activity, 
  Building2, 
  UserCheck, 
  CircleDollarSign, 
  Users, 
  Code2, 
  Database, 
  Bot, 
  Download, 
  RotateCcw,
  Sparkles as SparklesIcon
} from 'lucide-react';

interface NavbarProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  filters: FilterState;
  onResetFilters: () => void;
  onOpenAiCopilot: () => void;
  onExportData: () => void;
  activeFilterCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  filters,
  onResetFilters,
  onOpenAiCopilot,
  onExportData,
  activeFilterCount,
}) => {
  const tabs: { id: ViewTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'overview', label: 'Executive Overview', icon: Activity },
    { id: 'departments', label: 'Department Load', icon: Building2 },
    { id: 'doctors', label: 'Doctor Performance', icon: UserCheck },
    { id: 'financials', label: 'Financial Insights', icon: CircleDollarSign },
    { id: 'demographics', label: 'Demographics', icon: Users },
    { id: 'scenario', label: 'What-If Scenario', icon: SparklesIcon },
    { id: 'dax_sql', label: 'DAX & SQL Studio', icon: Code2 },
    { id: 'appointments', label: 'Appointment Log', icon: Database },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-lg shadow-slate-950/20">
      {/* Top Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Project Info */}
        <div className="flex items-center space-x-3.5">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center text-white font-bold shadow-md shadow-sky-500/30 cursor-pointer"
          >
            <Activity className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white uppercase">Medilytics Pro</h1>
              <motion.span 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-2 py-0.5 text-[10px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-md uppercase tracking-wider"
              >
                Power BI & SQL
              </motion.span>
            </div>
            <p className="text-[11px] text-slate-400 tracking-wide">
              Power BI Integrated DAX Engine &bull; Real-time 50K Recordset &bull; Cardiology Optimization
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {activeFilterCount > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onResetFilters}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
              title="Reset all active filters"
            >
              <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
              <span>Reset Filters ({activeFilterCount})</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onExportData}
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg shadow-lg shadow-sky-600/20 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Export Report</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenAiCopilot}
            className="inline-flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg shadow transition-all cursor-pointer relative overflow-hidden"
          >
            <Bot className="w-4 h-4 text-sky-400" />
            <span>AI Copilot</span>
            <span className="hidden md:inline-block px-1.5 py-0.2 text-[10px] font-bold bg-sky-500/20 text-sky-300 rounded border border-sky-500/30">
              Gemini 3.6
            </span>
          </motion.button>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 overflow-x-auto scrollbar-none">
        <nav className="flex space-x-1 py-2 relative" aria-label="Dashboard Views">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-sky-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbarActiveTab"
                    className="absolute inset-0 bg-sky-500/15 border border-sky-500/30 rounded-xl shadow-xs"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 relative z-10 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
