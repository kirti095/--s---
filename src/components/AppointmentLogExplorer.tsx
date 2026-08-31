import React, { useState } from 'react';
import { AppointmentRecord, FilterState } from '../types';
import { 
  Database, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Calendar, 
  User, 
  CreditCard, 
  Building2,
  Clock,
  AlertCircle
} from 'lucide-react';

interface AppointmentLogExplorerProps {
  appointments: AppointmentRecord[];
  filters: FilterState;
}

export const AppointmentLogExplorer: React.FC<AppointmentLogExplorerProps> = ({
  appointments,
  filters,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedRecord, setSelectedRecord] = useState<AppointmentRecord | null>(null);
  const itemsPerPage = 12;

  // Filter appointments based on Slicers
  const filteredAppointments = appointments.filter((apt) => {
    if (filters.department !== 'All' && apt.department !== filters.department) return false;
    if (filters.doctor !== 'All' && apt.doctorName !== filters.doctor) return false;
    if (filters.paymentMethod !== 'All' && apt.paymentMethod !== filters.paymentMethod) return false;
    if (filters.status !== 'All' && apt.status !== filters.status) return false;
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = apt.patientName.toLowerCase().includes(q);
      const matchId = apt.id.toLowerCase().includes(q);
      const matchDoc = apt.doctorName.toLowerCase().includes(q);
      if (!matchName && !matchId && !matchDoc) return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRecords = filteredAppointments.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-4">
      {/* Table Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Database className="w-5 h-5 text-blue-600" />
            <span>Appointment Record Explorer & Drill-Through Log</span>
          </h2>
          <p className="text-xs text-slate-500">
            Showing {filteredAppointments.length.toLocaleString()} matching records (Filtered by Power BI Slicers)
          </p>
        </div>

        {/* Pagination controls */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-slate-500">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="p-1.5 border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-1.5 border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Data Grid Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Appointment ID</th>
                <th className="py-3 px-4">Patient Name & Age</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Doctor</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4 text-right">Cost</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {currentRecords.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{apt.id}</td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-slate-900">{apt.patientName}</p>
                    <p className="text-[11px] text-slate-400">{apt.patientAge} yrs &bull; {apt.gender}</p>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-800">{apt.department}</td>
                  <td className="py-3 px-4 text-slate-700">{apt.doctorName}</td>
                  <td className="py-3 px-4">
                    <p className="font-mono text-slate-800">{apt.date}</p>
                    <p className="text-[11px] text-slate-400">{apt.timeSlot}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        apt.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : apt.status === 'Cancelled'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700">{apt.paymentMethod}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">${apt.cost}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedRecord(apt)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200"
                    >
                      Drill-Through
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Drill-Through Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg p-6 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 bg-blue-600 rounded-full" />
                <h3 className="text-lg font-bold text-slate-900">Appointment Detail: {selectedRecord.id}</h3>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-slate-400">Patient</p>
                  <p className="font-bold text-slate-900 text-sm">{selectedRecord.patientName}</p>
                  <p className="text-slate-500">{selectedRecord.patientAge} years old &bull; {selectedRecord.gender}</p>
                </div>
                <div>
                  <p className="text-slate-400">Department & Doctor</p>
                  <p className="font-bold text-slate-900 text-sm">{selectedRecord.department}</p>
                  <p className="text-slate-500">{selectedRecord.doctorName}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 border border-slate-200 rounded-lg">
                  <p className="text-slate-400">Date & Slot</p>
                  <p className="font-mono font-bold text-slate-900">{selectedRecord.date} {selectedRecord.timeSlot}</p>
                  <p className="text-slate-500">Booking Lead Time: {selectedRecord.leadTimeDays} days</p>
                </div>
                <div className="p-3 border border-slate-200 rounded-lg">
                  <p className="text-slate-400">Status</p>
                  <p className="font-extrabold uppercase text-slate-900">{selectedRecord.status}</p>
                  {selectedRecord.cancellationReason && (
                    <p className="text-rose-600 font-semibold mt-1">Reason: {selectedRecord.cancellationReason}</p>
                  )}
                </div>
              </div>

              <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-lg space-y-1">
                <p className="font-bold text-emerald-900 text-xs">Financial Billing Breakdown</p>
                <div className="flex justify-between text-slate-700">
                  <span>Total Cost:</span>
                  <span className="font-bold">${selectedRecord.cost}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Insurance Covered:</span>
                  <span className="font-bold text-emerald-700">${selectedRecord.insuranceCoverage}</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Patient Out-of-Pocket:</span>
                  <span className="font-bold text-slate-900">${selectedRecord.outOfPocket}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 bg-slate-900 text-white font-semibold text-xs rounded-lg hover:bg-slate-800"
              >
                Close Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
