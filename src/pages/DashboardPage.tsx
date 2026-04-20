import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Brain, Sparkles, RefreshCw, AlertTriangle, ShieldCheck, HelpCircle, HardDrive } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const DashboardPage: React.FC = () => {
  const { metrics, liveInteraction, user, setPage } = useApp();
  const [activeTab, setActiveTab] = useState<'realtime' | 'heatmap'>('realtime');

  // Heatmap helper (blocks of hours during the typical schedule)
  const heatmapHours = [
    { hour: '08:00', load: 'low' },
    { hour: '09:00', load: 'low' },
    { hour: '10:00', load: 'medium' },
    { hour: '11:00', load: 'high' },
    { hour: '12:00', load: 'medium' },
    { hour: '13:00', load: 'low' },
    { hour: '14:00', load: 'medium' },
    { hour: '15:00', load: 'high' },
    { hour: '16:00', load: 'high' },
    { hour: '17:00', load: 'medium' },
    { hour: '18:00', load: 'low' },
    { hour: '19:00', load: 'low' },
  ];

  const getHeatColor = (load: string) => {
    switch (load) {
      case 'low': return 'bg-slate-100 text-slate-500';
      case 'medium': return 'bg-indigo-100 text-indigo-700 font-medium border border-indigo-200/50';
      case 'high': return 'bg-indigo-200 text-indigo-800 font-semibold border border-indigo-300/40';
      default: return 'bg-slate-50';
    }
  };

  const currentWorkload = metrics[metrics.length - 1]?.workload || 0;
  const currentStress = metrics[metrics.length - 1]?.stress || 0;
  const currentFatigue = metrics[metrics.length - 1]?.fatigue || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-slate-800">
      {/* Extension status banner */}
      {!user?.isExtensionConnected && (
        <div className="mb-8 p-4 bg-amber-50/60 border border-amber-200/40 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-slate-800">No input patterns are linked.</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Connect your browser interaction workflow safely to evaluate metrics accurately.
              </p>
            </div>
          </div>
          <button
            onClick={() => setPage('extension')}
            className="text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg transition shadow-sm"
          >
            Pair Local Extension
          </button>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-400 block mb-1">Cognitive Load</span>
            <span className="text-2xl font-bold tracking-tight text-slate-800">{currentWorkload}%</span>
            <span className="text-[10px] block mt-1 text-indigo-500 font-medium">
              {currentWorkload > 70 ? 'High capacity' : currentWorkload > 40 ? 'Moderate capacity' : 'Optimal space'}
            </span>
          </div>
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Brain className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-400 block mb-1">Fatigue Accumulation</span>
            <span className="text-2xl font-bold tracking-tight text-slate-800">{currentFatigue}%</span>
            <span className="text-[10px] block mt-1 text-slate-500">
              {currentFatigue > 60 ? 'Rest strongly advised' : 'Acceptable levels'}
            </span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl text-slate-500">
            <HardDrive className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200/50 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-400 block mb-1">Nervous Response (Stress)</span>
            <span className="text-2xl font-bold tracking-tight text-slate-800">{currentStress}%</span>
            <span className="text-[10px] block mt-1 text-slate-400">Stable dynamics</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl text-slate-500">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-slate-100 mb-6 gap-6 text-sm">
        <button
          onClick={() => setActiveTab('realtime')}
          className={`pb-3 font-medium transition ${activeTab === 'realtime' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Workload Progression
        </button>
        <button
          onClick={() => setActiveTab('heatmap')}
          className={`pb-3 font-medium transition ${activeTab === 'heatmap' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Daily Allocation Heatmap
        </button>
      </div>

      {/* Graph Contents */}
      {activeTab === 'realtime' ? (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm mb-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              State Flow Tracking
              {user?.isExtensionConnected && (
                <span className="flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <RefreshCw className="w-2.5 h-2.5 animate-spin" /> Live Updating
                </span>
              )}
            </h3>
            <HelpCircle className="w-4 h-4 text-slate-300 cursor-help" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="workload" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} name="Workload" />
                <Line type="monotone" dataKey="stress" stroke="#38bdf8" strokeWidth={1.5} dot={{ r: 2 }} name="Stress Index" />
                <Line type="monotone" dataKey="fatigue" stroke="#94a3b8" strokeWidth={1.5} dot={{ r: 2 }} strokeDasharray="3 3" name="Fatigue" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm mb-10">
          <h3 className="text-sm font-semibold text-slate-800 mb-6">Aggregate Productivity Slots</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {heatmapHours.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl text-center text-xs flex flex-col justify-between h-20 ${getHeatColor(item.load)}`}
              >
                <span className="font-mono text-slate-400">{item.hour}</span>
                <span className="capitalize">{item.load}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactions Side Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-50 border border-slate-200/50 p-6 rounded-xl space-y-4">
          <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Interaction Rhythm Analytics
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Local behavioral parameters extracted passively to secure workflow optimizations.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-slate-100 p-4 rounded-lg flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium">Typing Cadence</span>
              <span className="text-lg font-bold mt-1 text-slate-700">{liveInteraction.typingSpeed} WPM</span>
            </div>
            <div className="bg-white border border-slate-100 p-4 rounded-lg flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium">Cadence Cohesion</span>
              <span className="text-lg font-bold mt-1 text-slate-700">{liveInteraction.typingFluidity}%</span>
            </div>
            <div className="bg-white border border-slate-100 p-4 rounded-lg flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium">Application Context Switches</span>
              <span className="text-lg font-bold mt-1 text-slate-700">{liveInteraction.focusShiftFrequency}/hr</span>
            </div>
            <div className="bg-white border border-slate-100 p-4 rounded-lg flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium">Active Pauses</span>
              <span className="text-lg font-bold mt-1 text-slate-700">{liveInteraction.inputPauses}/hr</span>
            </div>
          </div>
        </div>

        {/* Local suggestions layer */}
        <div className="bg-indigo-50/30 border border-indigo-100 p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-semibold text-indigo-950 flex items-center gap-1.5">
              💡 Balanced Focus
            </h4>
            <p className="text-xs text-indigo-700/80 mt-2 leading-relaxed">
              Based on immediate inputs: Your workload trend suggests stable cognitive health thresholds. Great concentration period ahead.
            </p>
          </div>
          <button
            onClick={() => setPage('settings')}
            className="w-full mt-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm transition"
          >
            Review Subscription Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
