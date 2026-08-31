import React from 'react';
import { Activity, ShieldCheck, Zap, Server, BellRing, Clock } from 'lucide-react';

export const LiveStatusTicker: React.FC = () => {
  return (
    <div className="bg-slate-900 border-b border-slate-800/80 text-slate-300 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left Status Indicators */}
        <div className="flex items-center space-x-4 overflow-x-auto scrollbar-none py-0.5">
          <div className="flex items-center space-x-1.5 min-w-max">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-slate-200">Power BI Gateway Live</span>
          </div>

          <span className="text-slate-700 font-bold">&bull;</span>

          <div className="flex items-center space-x-1.5 min-w-max text-slate-300">
            <Server className="w-3.5 h-3.5 text-sky-400" />
            <span>SQL Server 2022 (50,240 Sync Records)</span>
          </div>

          <span className="text-slate-700 font-bold hidden sm:inline">&bull;</span>

          <div className="hidden sm:flex items-center space-x-1.5 min-w-max text-slate-300">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Last DAX Refresh: Just now</span>
          </div>
        </div>

        {/* Right Alert Ticker */}
        <div className="flex items-center space-x-3 text-slate-400 min-w-max">
          <div className="flex items-center space-x-1.5 bg-rose-500/10 border border-rose-500/20 text-rose-300 px-2 py-0.5 rounded-md font-medium text-[10px]">
            <BellRing className="w-3 h-3 text-rose-400 animate-bounce" />
            <span>Cardiology Peak Alert: Wait time 38 mins</span>
          </div>

          <div className="hidden md:flex items-center space-x-1 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider">HIPAA Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};
