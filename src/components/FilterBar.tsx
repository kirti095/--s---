import React from 'react';
import { FilterState } from '../types';
import { DEPARTMENT_SUMMARIES, DOCTORS_LIST } from '../data/mockData';
import { Filter, Search, X, Calendar, User, CreditCard, Stethoscope, Users } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  onResetFilters: () => void;
  totalFilteredRecords?: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalFilteredRecords,
}) => {
  const departments = ['All', ...DEPARTMENT_SUMMARIES.map((d) => d.department)];
  const doctors = ['All', ...DOCTORS_LIST.map((d) => d.name)];
  const paymentMethods = ['All', 'Insurance', 'Cash', 'Credit Card', 'Mobile Wallet / UPI'];
  const ageGroups = [
    'All',
    '0-17 (Pediatric)',
    '18-35 (Young Adult)',
    '36-55 (Adult)',
    '56-75 (Senior)',
    '75+ (Geriatric)',
  ];
  const statuses = ['All', 'Completed', 'Cancelled', 'No-Show', 'Rescheduled'];
  const dateRanges: FilterState['dateRange'][] = [
    'YTD',
    'Last 30 Days',
    'Last 90 Days',
    'Q1 2025',
    'Q2 2025',
    'Q3 2025',
    'Q4 2025',
    'All Time',
  ];

  const hasActiveFilters =
    filters.department !== 'All' ||
    filters.doctor !== 'All' ||
    filters.paymentMethod !== 'All' ||
    filters.ageGroup !== 'All' ||
    filters.gender !== 'All' ||
    filters.status !== 'All' ||
    filters.dateRange !== 'YTD' ||
    filters.searchQuery !== '';

  return (
    <div className="bg-white border-b border-slate-200 shadow-xs px-4 sm:px-6 lg:px-8 py-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Slicer Label */}
        <div className="flex items-center space-x-2 text-slate-800 font-bold text-xs uppercase tracking-wider min-w-max">
          <Filter className="w-4 h-4 text-sky-600" />
          <span>Data Slicers</span>
          {totalFilteredRecords !== undefined && (
            <span className="normal-case text-slate-500 font-medium ml-1 text-[11px]">
              ({totalFilteredRecords.toLocaleString()} records)
            </span>
          )}
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-2 flex-1">
          {/* Department Slicer */}
          <div className="relative">
            <select
              value={filters.department}
              onChange={(e) => onFilterChange('department', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-2.5 pr-6 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent cursor-pointer hover:border-slate-300 transition-colors"
            >
              <option value="All">Dept: All</option>
              {departments.filter((d) => d !== 'All').map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Doctor Slicer */}
          <div className="relative">
            <select
              value={filters.doctor}
              onChange={(e) => onFilterChange('doctor', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-2.5 pr-6 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent cursor-pointer hover:border-slate-300 transition-colors"
            >
              <option value="All">Doctor: All</option>
              {doctors.filter((d) => d !== 'All').map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Method Slicer */}
          <div className="relative">
            <select
              value={filters.paymentMethod}
              onChange={(e) => onFilterChange('paymentMethod', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-2.5 pr-6 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent cursor-pointer hover:border-slate-300 transition-colors"
            >
              <option value="All">Payment: All</option>
              {paymentMethods.filter((p) => p !== 'All').map((pay) => (
                <option key={pay} value={pay}>
                  {pay}
                </option>
              ))}
            </select>
          </div>

          {/* Age Group Slicer */}
          <div className="relative">
            <select
              value={filters.ageGroup}
              onChange={(e) => onFilterChange('ageGroup', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-2.5 pr-6 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent cursor-pointer hover:border-slate-300 transition-colors"
            >
              <option value="All">Age: All</option>
              {ageGroups.filter((a) => a !== 'All').map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </select>
          </div>

          {/* Status Slicer */}
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-2.5 pr-6 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent cursor-pointer hover:border-slate-300 transition-colors"
            >
              <option value="All">Status: All</option>
              {statuses.filter((s) => s !== 'All').map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Quick Filter */}
          <div className="relative">
            <select
              value={filters.dateRange}
              onChange={(e) => onFilterChange('dateRange', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-md py-1.5 pl-2 pr-6 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
            >
              {dateRanges.map((range) => (
                <option key={range} value={range}>
                  Date: {range}
                </option>
              ))}
            </select>
          </div>

          {/* Search Box */}
          <div className="relative col-span-2 sm:col-span-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Search patient / ID..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange('searchQuery', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-md py-1.5 pl-8 pr-6 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {filters.searchQuery && (
              <button
                onClick={() => onFilterChange('searchQuery', '')}
                className="absolute right-2 top-2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Clear Filter button if active */}
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline flex items-center space-x-1 min-w-max"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Slicers</span>
          </button>
        )}
      </div>
    </div>
  );
};
