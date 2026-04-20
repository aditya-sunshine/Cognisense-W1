import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, EyeOff, Lock, Trash2, ArrowRight, Activity, Calendar, Award } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const LandingPage: React.FC = () => {
  const { setPage, user } = useApp();

  const mockPreviewData = [
    { time: '9 AM', workload: 25, stress: 20 },
    { time: '11 AM', workload: 65, stress: 35 },
    { time: '1 PM', workload: 40, stress: 50 },
    { time: '3 PM', workload: 80, stress: 70 },
    { time: '5 PM', workload: 35, stress: 40 },
  ];

  const handleCTAClick = () => {
    if (user) {
      setPage('dashboard');
    } else {
      setPage('signup');
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 font-sans min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium border border-indigo-100/50">
          <ShieldCheck className="w-4 h-4" /> Zero telemetry logging
        </div>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
          Understand your cognitive workload —{' '}
          <span className="text-indigo-600 font-normal italic">without invading privacy.</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Cognisense intelligently assesses how you interact with your device—such as cadence shifts and pauses—rather than inspecting messages or voice.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <button
            onClick={handleCTAClick}
            className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
          >
            Start 3-Day Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-6 py-3 border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-slate-100 transition-colors text-center"
          >
            See How It Works
          </a>
        </div>
      </section>

      {/* How Cognisense Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-100">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            A quiet approach to workflow efficiency.
          </h2>
          <p className="text-slate-500">
            Advanced analytics generated exclusively from meta-input kinetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              step: '01',
              title: 'Pattern Observation',
              description:
                'We gauge background processing cues: typing variations, scroll speeds, active interruptions.',
            },
            {
              step: '02',
              title: 'Baseline Correlation',
              description:
                'The system matches live usage indicators with customized benchmarks, accounting for baseline ranges.',
            },
            {
              step: '03',
              title: 'Meaningful Dashboards',
              description:
                'Receive immediate visual summaries regarding current bandwidth limits and suggested cooldown periods.',
            },
          ].map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm relative group">
              <div className="text-4xl font-extrabold text-slate-100 absolute top-4 right-6 group-hover:text-indigo-50 transition-colors">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2 mt-4">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-slate-400">
          💡 <span className="font-medium text-slate-600">Strict Protocol:</span> No text storage. No screen grabs. Absolutely zero continuous audio tracking.
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="bg-slate-100/50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Actionable dashboards that fit gracefully into productivity.
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Stay updated via charts describing mental shifts without getting pulled into heavy data structures. Track exhaustion levels consistently.
              </p>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-500" /> Hourly Cognitive Load Monitoring
                </li>
                <li className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-500" /> Week-over-week burnout diagnostics
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-lg h-64 relative">
              <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] rounded-2xl flex items-center justify-center pointer-events-none">
                <span className="text-xs font-semibold text-slate-400 bg-white border border-slate-100 px-3 py-1.5 rounded-full shadow-sm">
                  Interactive Live Sample
                </span>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockPreviewData}>
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="workload" stroke="#6366f1" fill="#e0e7ff" opacity={0.6} />
                  <Area type="monotone" dataKey="stress" stroke="#94a3b8" fill="#f1f5f9" opacity={0.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Ethics Section */}
      <section id="privacy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
            Your data stays in your physical control.
          </h2>
          <p className="text-slate-500 text-sm">
            We are designing safety directly into our algorithm infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <EyeOff className="w-5 h-5 text-indigo-500" />,
              title: 'No Keystroke Logging',
              description: 'Our algorithms look for movement variations, not individual characters.',
            },
            {
              icon: <Lock className="w-5 h-5 text-indigo-500" />,
              title: 'Device Lockdown',
              description: 'Reports process entirely locally within background workers.',
            },
            {
              icon: <Award className="w-5 h-5 text-indigo-500" />,
              title: 'Opt-Out Sync',
              description: 'We do not sell information endpoints to third-party databases.',
            },
            {
              icon: <Trash2 className="w-5 h-5 text-indigo-500" />,
              title: 'Instant Erasure',
              description: 'A single setting deletes stored data immediately from local caches.',
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-start gap-3 p-5 bg-slate-50 border border-slate-200/40 rounded-xl">
              <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm">{item.icon}</div>
              <h3 className="text-sm font-semibold text-slate-800">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing & Subscriptions */}
      <section id="pricing" className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Flexible plans for sustainable productivity.</h2>
            <p className="text-slate-400 text-sm">Cancel anytime securely. Zero concealed costs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
            {/* Trial */}
            <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-slate-200 text-sm">Free Trial</h3>
                <p className="text-2xl font-bold mt-2">₹0</p>
                <p className="text-xs text-slate-400 mt-1">First 3 Days</p>
                <ul className="mt-6 space-y-2 text-xs text-slate-300">
                  <li>• Full workspace analytics</li>
                  <li>• Simple configuration setup</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setPage('signup');
                }}
                className="w-full mt-6 py-2 bg-slate-700 hover:bg-slate-600 rounded text-xs font-semibold transition"
              >
                Sign Up
              </button>
            </div>

            {/* Monthly */}
            <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-slate-200 text-sm">Monthly Plan</h3>
                <p className="text-2xl font-bold mt-2">₹199<span className="text-xs text-slate-400 font-normal"> /mo</span></p>
                <p className="text-xs text-slate-400 mt-1">Paid month to month</p>
                <ul className="mt-6 space-y-2 text-xs text-slate-300">
                  <li>• Consistent metric history</li>
                  <li>• Advanced recommendations</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setPage('signup');
                }}
                className="w-full mt-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded text-xs font-semibold transition"
              >
                Select
              </button>
            </div>

            {/* 6-Month */}
            <div className="bg-slate-800/80 border-2 border-indigo-500 p-6 rounded-2xl flex flex-col justify-between relative">
              <span className="absolute -top-3 left-6 bg-indigo-500 text-[10px] text-white px-2 py-0.5 rounded-full font-bold">
                RECOMMENDED FOR STUDENTS
              </span>
              <div>
                <h3 className="font-medium text-indigo-300 text-sm">6-Month Plan</h3>
                <p className="text-2xl font-bold mt-2">₹999<span className="text-xs text-slate-400 font-normal"> /mo</span></p>
                <p className="text-xs text-indigo-200 mt-1">Billed semi-annually</p>
                <ul className="mt-6 space-y-2 text-xs text-slate-300">
                  <li>• Optimized exhaustion thresholds</li>
                  <li>• Guided interval breaks</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setPage('signup');
                }}
                className="w-full mt-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded text-xs font-semibold transition"
              >
                Get Started
              </button>
            </div>

            {/* Annual */}
            <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-slate-200 text-sm">Annual Plan</h3>
                <p className="text-2xl font-bold mt-2">₹1799<span className="text-xs text-slate-400 font-normal"> /mo</span></p>
                <p className="text-xs text-slate-400 mt-1">Best long-term value</p>
                <ul className="mt-6 space-y-2 text-xs text-slate-300">
                  <li>• 12 Months full analytics</li>
                  <li>• Highest support priority</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setPage('signup');
                }}
                className="w-full mt-6 py-2 bg-slate-700 hover:bg-slate-600 rounded text-xs font-semibold transition"
              >
                Choose Annual
              </button>
            </div>
          </div>
          <p className="text-center text-xs text-slate-500 mt-10">Local sandbox access provided standard on all options.</p>
        </div>
      </section>
    </div>
  );
};
