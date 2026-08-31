import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DAX_MEASURES, SQL_QUERIES } from '../data/daxAndSql';
import { DAXMeasure, SQLQuery } from '../types';
import { 
  Code2, 
  Database, 
  Copy, 
  Check, 
  Play, 
  Search, 
  Sparkles, 
  Terminal,
  FileCode,
  CheckCircle2
} from 'lucide-react';

export const DaxSqlStudio: React.FC = () => {
  const [activeStudioTab, setActiveStudioTab] = useState<'dax' | 'sql'>('dax');
  const [selectedDaxCategory, setSelectedDaxCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [executingSqlId, setExecutingSqlId] = useState<string | null>(null);
  const [executedResults, setExecutedResults] = useState<{ [key: string]: boolean }>({});

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const executeQuery = (queryId: string) => {
    setExecutingSqlId(queryId);
    setTimeout(() => {
      setExecutingSqlId(null);
      setExecutedResults((prev) => ({ ...prev, [queryId]: true }));
    }, 600);
  };

  const daxCategories = ['All', 'Key Metrics', 'Department Analysis', 'Financial Metrics', 'Doctor Performance'];

  const filteredDax = DAX_MEASURES.filter((m) => {
    const matchesCategory = selectedDaxCategory === 'All' || m.category === selectedDaxCategory;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.formula.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredSql = SQL_QUERIES.filter((q) => {
    return (
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.query.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Studio Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-sky-400 font-bold text-xs uppercase tracking-widest mb-1">
              <Code2 className="w-4 h-4 text-sky-400" />
              <span>Power BI DAX & SQL Code Studio</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              Data Model Measures & Database Query Workbench
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Inspect DAX formulas used to drive the +45% decision-making efficiency gain and execute optimized SQL queries.
            </p>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex p-1 bg-slate-800 rounded-xl border border-slate-700 relative">
            <button
              onClick={() => setActiveStudioTab('dax')}
              className={`relative flex items-center space-x-2 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeStudioTab === 'dax' ? 'text-white font-extrabold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeStudioTab === 'dax' && (
                <motion.div
                  layoutId="studioActiveTab"
                  className="absolute inset-0 bg-sky-600 rounded-lg shadow-md shadow-sky-600/30"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <FileCode className="w-4 h-4 relative z-10" />
              <span className="relative z-10">DAX Measures ({DAX_MEASURES.length})</span>
            </button>
            <button
              onClick={() => setActiveStudioTab('sql')}
              className={`relative flex items-center space-x-2 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeStudioTab === 'sql' ? 'text-white font-extrabold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeStudioTab === 'sql' && (
                <motion.div
                  layoutId="studioActiveTab"
                  className="absolute inset-0 bg-sky-600 rounded-lg shadow-md shadow-sky-600/30"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Database className="w-4 h-4 relative z-10" />
              <span className="relative z-10">SQL Queries ({SQL_QUERIES.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {activeStudioTab === 'dax' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 mr-2 uppercase tracking-wider">Category:</span>
            {daxCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedDaxCategory(cat)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  selectedDaxCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder={`Search ${activeStudioTab === 'dax' ? 'DAX measures' : 'SQL queries'}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg py-2 pl-9 pr-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Main Content Area */}
      {activeStudioTab === 'dax' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDax.map((measure) => (
            <div
              key={measure.id}
              className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    {measure.category}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-500 font-mono">Value:</span>
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {measure.computedValue}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1">{measure.name}</h3>
                <p className="text-xs text-slate-600 mb-4">{measure.description}</p>

                {/* DAX Formula Box */}
                <div className="relative bg-slate-950 text-slate-100 p-4 rounded-lg font-mono text-xs overflow-x-auto border border-slate-800 mb-3">
                  <button
                    onClick={() => copyToClipboard(measure.formula, measure.id)}
                    className="absolute right-2 top-2 p-1.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded transition-colors"
                    title="Copy DAX Formula"
                  >
                    {copiedId === measure.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <pre className="whitespace-pre-wrap">{measure.formula}</pre>
                </div>
              </div>

              <div className="mt-2 pt-3 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">SQL Equivalent:</p>
                <div className="bg-slate-50 p-2.5 rounded border border-slate-200 font-mono text-[11px] text-slate-700 overflow-x-auto">
                  <pre className="whitespace-pre-wrap">{measure.sqlEquivalent}</pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {filteredSql.map((sql) => {
            const isExecuted = executedResults[sql.id];
            const isExecuting = executingSqlId === sql.id;

            return (
              <div key={sql.id} className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                      <Database className="w-4 h-4 text-blue-600" />
                      <span>{sql.title}</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{sql.purpose}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyToClipboard(sql.query, sql.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors flex items-center space-x-1"
                    >
                      {copiedId === sql.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copy SQL</span>
                    </button>

                    <button
                      onClick={() => executeQuery(sql.id)}
                      disabled={isExecuting}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors flex items-center space-x-1.5 shadow-xs disabled:opacity-50"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>{isExecuting ? 'Running Query...' : 'Run Query'}</span>
                    </button>
                  </div>
                </div>

                {/* SQL Editor Box */}
                <div className="bg-slate-950 text-emerald-400 p-4 rounded-lg font-mono text-xs overflow-x-auto border border-slate-800">
                  <pre className="whitespace-pre-wrap">{sql.query}</pre>
                </div>

                {/* Query Output Status */}
                {isExecuted && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex items-center justify-between text-slate-700 animate-fadeIn">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-emerald-800">Query Executed Successfully</span>
                    </div>
                    <div className="flex items-center space-x-4 font-mono text-[11px] text-slate-500">
                      <span>Execution Time: {sql.executionTimeMs}ms</span>
                      <span>Rows Returned: {sql.rowCount} rows</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
