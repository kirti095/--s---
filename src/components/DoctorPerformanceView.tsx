import React from 'react';
import { DOCTORS_LIST } from '../data/mockData';
import { Doctor } from '../types';
import { 
  UserCheck, 
  Star, 
  Clock, 
  DollarSign, 
  CalendarCheck, 
  XCircle, 
  Award,
  Search,
  Filter
} from 'lucide-react';

interface DoctorPerformanceViewProps {
  onSelectDoctorFilter: (docName: string) => void;
}

export const DoctorPerformanceView: React.FC<DoctorPerformanceViewProps> = ({
  onSelectDoctorFilter,
}) => {
  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Doctor Performance & Staffing Optimization
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Analyzing 24 medical specialists across patient satisfaction, completion throughput, wait times, and cancellation rates.
          </p>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Avg Satisfaction</p>
            <p className="text-base font-extrabold text-amber-600">4.86 / 5.0</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <p className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Top Revenue Doctor</p>
            <p className="text-base font-extrabold text-emerald-600">Dr. Elena Rostova ($1.28M)</p>
          </div>
        </div>
      </div>

      {/* Grid of Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {DOCTORS_LIST.map((doc) => {
          const completionRate = ((doc.completedCount / doc.appointmentsCount) * 100).toFixed(1);
          const cancelRate = ((doc.cancelledCount / doc.appointmentsCount) * 100).toFixed(1);

          return (
            <div
              key={doc.id}
              onClick={() => onSelectDoctorFilter(doc.name)}
              className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-sky-300 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Avatar & Rating */}
                <div className="flex items-start justify-between mb-3">
                  <img
                    src={doc.avatarUrl}
                    alt={doc.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 group-hover:border-sky-500 transition-colors"
                  />
                  <div className="flex items-center space-x-1 bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>{doc.rating}</span>
                  </div>
                </div>

                {/* Doctor Name & Specialization */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {doc.name}
                </h3>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md mb-2">
                  {doc.department}
                </span>
                <p className="text-xs text-slate-500 line-clamp-1 mb-4">{doc.specialization}</p>

                {/* Performance Metrics List */}
                <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 flex items-center space-x-1">
                      <CalendarCheck className="w-3.5 h-3.5 text-sky-500" />
                      <span>Completed Volume:</span>
                    </span>
                    <span className="font-extrabold text-slate-900">
                      {doc.completedCount.toLocaleString()} ({completionRate}%)
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 flex items-center space-x-1">
                      <XCircle className="w-3.5 h-3.5 text-rose-500" />
                      <span>Doctor Cancellation:</span>
                    </span>
                    <span className={`font-bold ${Number(cancelRate) > 8 ? 'text-rose-600' : 'text-slate-800'}`}>
                      {cancelRate}% ({doc.cancelledCount})
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Avg Wait Time:</span>
                    </span>
                    <span className={`font-bold ${doc.avgWaitMinutes > 30 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {doc.avgWaitMinutes} mins
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 flex items-center space-x-1">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Revenue Billing:</span>
                    </span>
                    <span className="font-extrabold text-emerald-600">
                      ${(doc.revenueGenerated / 1000).toFixed(0)}K
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-right">
                <span className="text-xs font-bold text-sky-600 group-hover:underline">
                  Filter by {doc.name.split(' ')[1]} &rarr;
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
