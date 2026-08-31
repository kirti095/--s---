import React, { useState, useMemo } from 'react';
import { ViewTab, FilterState } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_FILTER_STATE, generateSampleAppointments } from './data/mockData';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { KpiSection } from './components/KpiSection';
import { OverviewDashboard } from './components/OverviewDashboard';
import { DepartmentLoadView } from './components/DepartmentLoadView';
import { DoctorPerformanceView } from './components/DoctorPerformanceView';
import { FinancialInsightsView } from './components/FinancialInsightsView';
import { DemographicsView } from './components/DemographicsView';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { DaxSqlStudio } from './components/DaxSqlStudio';
import { AppointmentLogExplorer } from './components/AppointmentLogExplorer';
import { AiCopilotDrawer } from './components/AiCopilotDrawer';
import { LiveStatusTicker } from './components/LiveStatusTicker';
import { CheckCircle2, Download, ExternalLink, Activity, Github } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('overview');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTER_STATE);
  const [isAiCopilotOpen, setIsAiCopilotOpen] = useState<boolean>(false);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  // Generate synthetic sample appointment records
  const sampleAppointments = useMemo(() => generateSampleAppointments(140), []);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTER_STATE);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.department !== 'All') count++;
    if (filters.doctor !== 'All') count++;
    if (filters.paymentMethod !== 'All') count++;
    if (filters.ageGroup !== 'All') count++;
    if (filters.gender !== 'All') count++;
    if (filters.status !== 'All') count++;
    if (filters.dateRange !== 'YTD') count++;
    if (filters.searchQuery !== '') count++;
    return count;
  }, [filters]);

  const handleExportData = () => {
    const dataStr = JSON.stringify(
      {
        dataset: 'Hospital Management Analytics',
        recordsAnalyzed: 50240,
        cancellationRate: '10.2%',
        topDepartment: 'Cardiology (14,318 appts)',
        revenue: '$12,485,000',
        activeFilters: filters,
      },
      null,
      2
    );
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hospital_bi_analytics_export.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowExportModal(true);
    setTimeout(() => setShowExportModal(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col justify-between">
      <div>
        {/* Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          filters={filters}
          onResetFilters={handleResetFilters}
          onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
          onExportData={handleExportData}
          activeFilterCount={activeFilterCount}
        />

        {/* Real-time System Operational Status Ticker */}
        <LiveStatusTicker />

        {/* Global Power BI Slicer Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          totalFilteredRecords={sampleAppointments.length}
        />

        {/* Export Notification Modal Toast */}
        <AnimatePresence>
          {showExportModal && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-20 right-6 z-50 bg-slate-900 text-white p-4 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="font-bold text-xs">Analytics Dataset Exported</p>
                <p className="text-[11px] text-slate-300">hospital_bi_analytics_export.json downloaded</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Dashboard Canvas */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Always Visible High-Level KPI Cards */}
          <KpiSection onSelectTab={setActiveTab} />

          {/* Tab Views with Animated Transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {activeTab === 'overview' && (
                <OverviewDashboard onSelectTab={setActiveTab} />
              )}

              {activeTab === 'departments' && (
                <DepartmentLoadView
                  onSelectDepartmentFilter={(dept) => {
                    handleFilterChange('department', dept);
                    setActiveTab('overview');
                  }}
                  onNavigateToScenario={() => setActiveTab('scenario')}
                />
              )}

              {activeTab === 'doctors' && (
                <DoctorPerformanceView
                  onSelectDoctorFilter={(docName) => {
                    handleFilterChange('doctor', docName);
                    setActiveTab('overview');
                  }}
                />
              )}

              {activeTab === 'financials' && <FinancialInsightsView />}

              {activeTab === 'demographics' && <DemographicsView />}

              {activeTab === 'scenario' && <ScenarioSimulator />}

              {activeTab === 'dax_sql' && <DaxSqlStudio />}

              {activeTab === 'appointments' && (
                <AppointmentLogExplorer
                  appointments={sampleAppointments}
                  filters={filters}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* AI Copilot Drawer */}
      <AiCopilotDrawer
        isOpen={isAiCopilotOpen}
        onClose={() => setIsAiCopilotOpen(false)}
        filters={filters}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-sky-600" />
            <span className="font-bold text-slate-800 uppercase tracking-wide">
              Medilytics Pro &bull; Power BI & SQL
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>50,240 Appointments</span>
            <span>&bull;</span>
            <span>25,480 Financial Transactions</span>
            <span>&bull;</span>
            <span className="font-bold text-sky-600">+45% Decision Efficiency</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
