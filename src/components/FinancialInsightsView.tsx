import React, { useState } from 'react';
import { PAYMENT_METHODS_SUMMARY } from '../data/mockData';
import { 
  CircleDollarSign, 
  CreditCard, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight, 
  TrendingUp, 
  Zap,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const FinancialInsightsView: React.FC = () => {
  const [digitalShiftPercentage, setDigitalShiftPercentage] = useState<number>(20);

  // Calculate potential financial savings from shifting cash to digital payment gateway
  const totalCashAmount = 4769000;
  const shiftedCashAmount = (totalCashAmount * digitalShiftPercentage) / 100;
  const processingDaysSaved = 14; // Reduces settlement delay
  const adminCostReduction = Math.round(shiftedCashAmount * 0.025); // 2.5% admin handling savings

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-xl p-6 shadow-md border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded-md border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
              <CircleDollarSign className="w-4 h-4" />
              <span>Financial Intelligence (25,480 Transactions)</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              Cash & Insurance Payment Dominance Analysis
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Insurance (<strong className="text-emerald-300">$5.84M</strong> &bull; 46.8%) and Cash (<strong className="text-amber-300">$4.77M</strong> &bull; 38.2%) account for <strong className="text-white">85.0% of all hospital transactions</strong>. Implementing digital payment gateways reduces counter settlement delay from 14 days to instant settlement.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center min-w-[260px]">
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <p className="text-[11px] text-slate-400">Total Billed Revenue</p>
              <p className="text-xl font-extrabold text-emerald-400">$12.485M</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <p className="text-[11px] text-slate-400">Cash + Ins Share</p>
              <p className="text-xl font-extrabold text-blue-400">85.0%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Payment Method Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PAYMENT_METHODS_SUMMARY.map((method, idx) => (
          <div
            key={method.id}
            className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-blue-400 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span
                  className="w-3.5 h-3.5 rounded-full inline-block"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                  {method.percentageShare}% Share
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-1">{method.paymentMethod}</h3>
              <p className="text-2xl font-extrabold text-slate-900 tracking-tight mb-3">
                ${(method.amount / 1000000).toFixed(2)}M
              </p>

              <div className="space-y-2 text-xs border-t border-slate-100 pt-3 text-slate-600">
                <div className="flex justify-between">
                  <span>Transactions Volume:</span>
                  <span className="font-bold text-slate-900">{method.transactionCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Settlement Time:</span>
                  <span className={`font-bold ${method.processingTimeDays > 5 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {method.processingTimeDays} days
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Gateway Fee %:</span>
                  <span className="font-semibold text-slate-800">{method.gatewayFeePercentage}%</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
              Status: <span className="font-bold text-emerald-600">{method.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Gateway Shift Simulator */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-2 mb-2">
          <Zap className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-bold text-slate-900">
            Payment Gateway Integration Strategy & Cash Shift Model
          </h3>
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Simulate transitioning over-the-counter Cash payments into instant UPI / Mobile Gateway payments to optimize cash flow and reduce handling overhead.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                <span>Shift Cash Volume to Digital Gateway:</span>
                <span className="text-blue-600 font-extrabold text-sm">{digitalShiftPercentage}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={digitalShiftPercentage}
                onChange={(e) => setDigitalShiftPercentage(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>5% (Conservative)</span>
                <span>25% (Target)</span>
                <span>50% (Aggressive)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-slate-500">Converted Cash Revenue</p>
                <p className="text-base font-extrabold text-blue-600">${(shiftedCashAmount / 1000).toFixed(0)}K</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-slate-500">Estimated Admin Savings</p>
                <p className="text-base font-extrabold text-emerald-600">${adminCostReduction.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Gateway Strategy Strategic Recommendations</span>
            </h4>
            <ul className="space-y-2 text-slate-600 list-disc pl-4">
              <li>
                <strong>Automated Pre-Authorization</strong>: Integrate hospital EHR with Insurance gateways to eliminate the 14.2-day claim settlement delay.
              </li>
              <li>
                <strong>QR Code Billing at Counter</strong>: Placing UPI/Card terminals at discharge desks directly shifts 20%+ cash payers to digital.
              </li>
              <li>
                <strong>Reduced Reconciliation Friction</strong>: Digital transactions automatically tie into hospital ERP, saving 150+ administrative audit hours monthly.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
