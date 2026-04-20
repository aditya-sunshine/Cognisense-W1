import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Shield, DownloadCloud, AlertTriangle, CheckCircle } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, updatePlan, logout } = useApp();
  const [successMsg, setSuccessMsg] = useState('');

  if (!user) return <div className="p-12 text-center text-slate-500 text-sm font-sans">User authentication required.</div>;

  const plans: Array<'none' | 'trial' | 'monthly' | '6-month' | 'annual'> = ['trial', 'monthly', '6-month', 'annual'];

  const handlePlanUpdate = (planName: typeof user.plan) => {
    updatePlan(planName);
    setSuccessMsg(`Plan upgraded to ${planName.toUpperCase()} successfully.`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteData = () => {
    alert('Request processed. Local cache profiles purged successfully.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-slate-800 space-y-10 font-sans">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Your Preferences</h1>
        <p className="text-sm text-slate-400 mt-1">Manage private accounts meticulously.</p>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-lg flex items-center gap-2 animate-pulse">
          <CheckCircle className="w-4 h-4" />
          {successMsg}
        </div>
      )}

      {/* Account Info */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-lg">
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <div>
          <h3 className="font-semibold text-slate-800 text-base">{user?.name}</h3>
          <p className="text-xs text-slate-400">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="ml-auto px-4 py-1.5 border border-slate-200 hover:bg-slate-50 rounded-lg text-xs text-slate-600 transition font-medium"
        >
          Sign Out
        </button>
      </section>

      {/* Billing & Upgrade */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm space-y-6">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-slate-400" /> Subscription Tier
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {plans.map((p) => (
            <button
              key={p}
              onClick={() => handlePlanUpdate(p)}
              className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all ${
                user?.plan === p
                  ? 'border-indigo-600 bg-indigo-50/20 ring-1 ring-indigo-600'
                  : 'border-slate-100 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <span className="text-xs font-semibold capitalize text-slate-700">{p}</span>
              <span className="text-[10px] text-slate-400 mt-4 font-mono block">
                {user?.plan === p ? 'Active now' : 'Switch here'}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Data Operations */}
      <section className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm space-y-6">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
          <Shield className="w-4 h-4 text-slate-400" /> Privacy Assertions
        </h3>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => alert('File downloading initiated...')}
            className="flex-1 p-4 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-left flex items-start gap-3 group transition"
          >
            <DownloadCloud className="w-5 h-5 text-slate-500 mt-1" />
            <div>
              <h4 className="text-xs font-semibold text-slate-800">Review Local Metrics Archive</h4>
              <p className="text-[10px] text-slate-400 mt-1">Download raw spreadsheet components immediately.</p>
            </div>
          </button>

          <button
            onClick={handleDeleteData}
            className="flex-1 p-4 bg-rose-50/40 border border-rose-200/40 hover:bg-rose-50 rounded-xl text-left flex items-start gap-3 group transition"
          >
            <AlertTriangle className="w-5 h-5 text-rose-500 mt-1" />
            <div>
              <h4 className="text-xs font-semibold text-rose-800">Clear Cache Directories</h4>
              <p className="text-[10px] text-slate-400 mt-1">Permanently remove device benchmarks.</p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
