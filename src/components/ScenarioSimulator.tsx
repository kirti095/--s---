import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  ArrowRight, 
  HeartPulse, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Calendar,
  Users,
  ShieldAlert
} from 'lucide-react';

export const ScenarioSimulator: React.FC = () => {
  const [smsReminders, setSmsReminders] = useState<boolean>(true);
  const [extraCardiologyDocs, setExtraCardiologyDocs] = useState<number>(2);
  const [digitizeCash, setDigitizeCash] = useState<boolean>(true);
  const [leadTimeCap, setLeadTimeCap] = useState<boolean>(true);

  // Calculated metrics based on parameters
  const totalAppointments = 50240;
  const initialCancellations = 5124; // 10.2%
  
  // Reduction factors
  let cancellationReductionPct = 0;
  if (smsReminders) cancellationReductionPct += 3.8; // Drops from 10.2% to 6.4%
  if (leadTimeCap) cancellationReductionPct += 0.8; // Drops further to 5.6%

  const newCancellationRate = Math.max(4.2, 10.2 - cancellationReductionPct);
  const newCancellationsCount = Math.round((totalAppointments * newCancellationRate) / 100);
  const preventedCancellations = initialCancellations - newCancellationsCount;
  const avgApptRevenue = 248; // $248 average per appt
  const recoveredRevenue = preventedCancellations * avgApptRevenue;

  // Cardiology Wait Time Reduction
  const initialCardiologyWait = 38; // 38 minutes
  const waitReductionMinutes = extraCardiologyDocs * 7.5; // Each doctor reduces wait by 7.5 mins
  const newCardiologyWait = Math.max(18, initialCardiologyWait - waitReductionMinutes);

  // Settlement Time Reduction
  const initialSettlementDays = 14.2;
  const newSettlementDays = digitizeCash ? 2.4 : initialSettlementDays;

  // Overall Decision Efficiency Gain
  const decisionEfficiencyGain = 45.0 + (smsReminders ? 5 : 0) + (extraCardiologyDocs * 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800"
      >
        <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs uppercase tracking-widest mb-2">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>Interactive What-If Simulation Engine</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-white mb-2">
          Hospital Resource & Schedule Optimization Simulator
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
          Test intervention strategies to reduce the 10.2% cancellation rate, eliminate Cardiology scheduling conflicts, and accelerate financial settlement.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Parameter Controls */}
        <motion.div 
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Intervention Controls</h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSmsReminders(true);
                setExtraCardiologyDocs(2);
                setDigitizeCash(true);
                setLeadTimeCap(true);
              }}
              className="text-xs text-sky-600 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Scenario</span>
            </motion.button>
          </div>

          {/* Toggle 1: SMS Reminders */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 text-xs">Automated SMS & WhatsApp Reminders</p>
                <p className="text-[11px] text-slate-500">24h & 48h prior appointment confirmation prompt</p>
              </div>
              <input
                type="checkbox"
                checked={smsReminders}
                onChange={(e) => setSmsReminders(e.target.checked)}
                className="w-5 h-5 accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Slider 2: Add Cardiology Physicians */}
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-900">
              <span>Add Cardiology Specialists:</span>
              <span className="text-blue-600 font-extrabold text-sm">+{extraCardiologyDocs} Doctors</span>
            </div>
            <input
              type="range"
              min="0"
              max="4"
              step="1"
              value={extraCardiologyDocs}
              onChange={(e) => setExtraCardiologyDocs(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>+0 (Status Quo)</span>
              <span>+2 (Recommended)</span>
              <span>+4 (Max Expansion)</span>
            </div>
          </div>

          {/* Toggle 3: Digitize Cash Payments */}
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 text-xs">Digitize Counter Cash Payments</p>
                <p className="text-[11px] text-slate-500">QR code payment desks to shift 20% cash payers</p>
              </div>
              <input
                type="checkbox"
                checked={digitizeCash}
                onChange={(e) => setDigitizeCash(e.target.checked)}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Toggle 4: Lead Time Cap */}
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 text-xs">Cap Booking Lead Time (Max 14 Days)</p>
                <p className="text-[11px] text-slate-500">Prevents advance booking drop-offs and ghost slots</p>
              </div>
              <input
                type="checkbox"
                checked={leadTimeCap}
                onChange={(e) => setLeadTimeCap(e.target.checked)}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Simulated Outcomes */}
        <div className="lg:col-span-7 bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Projected Operational Impact</h3>
            <p className="text-xs text-slate-500">Real-time simulation results calculated across 50,240 appointments</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Outcome 1: Cancellation Rate */}
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                New Cancellation Rate
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-blue-900">{newCancellationRate.toFixed(1)}%</span>
                <span className="text-xs text-slate-500 line-through">10.2%</span>
              </div>
              <p className="text-xs font-bold text-emerald-700 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
                <span>{preventedCancellations.toLocaleString()} cancellations prevented!</span>
              </p>
            </div>

            {/* Outcome 2: Recovered Revenue */}
            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-1">
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                Recovered Revenue
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-emerald-900">
                  +${(recoveredRevenue / 1000).toFixed(0)}K
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Direct bottom-line gain from retained appointment slots
              </p>
            </div>

            {/* Outcome 3: Cardiology Wait Time */}
            <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200 space-y-1">
              <span className="text-xs font-semibold text-purple-700 uppercase tracking-wider">
                Cardiology Avg Wait Time
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-purple-900">{newCardiologyWait.toFixed(0)} mins</span>
                <span className="text-xs text-slate-500 line-through">38 mins</span>
              </div>
              <p className="text-xs font-bold text-purple-700">
                Wait reduced by {initialCardiologyWait - newCardiologyWait} minutes per patient
              </p>
            </div>

            {/* Outcome 4: Decision Efficiency */}
            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 space-y-1">
              <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                Decision Efficiency
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-amber-900">+{decisionEfficiencyGain.toFixed(0)}%</span>
              </div>
              <p className="text-xs text-slate-600">
                Automated Power BI resource allocation speedup
              </p>
            </div>
          </div>

          {/* Implementation Recommendation Card */}
          <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 text-xs space-y-2">
            <h4 className="font-bold text-blue-300 text-sm flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Simulated Implementation ROI Summary</span>
            </h4>
            <p className="text-slate-300 leading-relaxed">
              By deploying <strong className="text-white">SMS reminders</strong> and recruiting <strong className="text-white font-bold">2 additional Cardiology specialists</strong>, the hospital achieves a <strong className="text-emerald-400 font-bold">${(recoveredRevenue / 1000).toFixed(0)}K revenue recovery</strong> and brings Cardiology wait times down from 38 mins to <strong className="text-amber-300 font-bold">23 mins</strong>, fully resolving morning scheduling bottlenecks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
