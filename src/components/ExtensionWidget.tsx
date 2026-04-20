import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RefreshCcw, Power, ShieldCheck } from 'lucide-react';

export const ExtensionWidget: React.FC = () => {
  const { user, toggleExtension } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const connected = user.isExtensionConnected;

  return (
    <div
      className={`fixed bottom-6 right-6 bg-white border border-slate-200 shadow-xl rounded-2xl transition-all duration-300 z-50 overflow-hidden font-sans ${
        collapsed ? 'w-14 h-14 rounded-full flex items-center justify-center cursor-pointer' : 'w-72'
      }`}
      onClick={() => collapsed && setCollapsed(false)}
    >
      {collapsed ? (
        <div className="relative">
          <ShieldCheck className={`w-6 h-6 ${connected ? 'text-indigo-500 animate-pulse' : 'text-slate-400'}`} />
          {connected && <span className="absolute -top-1 -right-1 bg-emerald-500 w-2.5 h-2.5 rounded-full border border-white"></span>}
        </div>
      ) : (
        <div>
          <div className="p-3.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-medium text-xs text-slate-800">
              <ShieldCheck className={`w-4 h-4 ${connected ? 'text-indigo-500' : 'text-slate-400'}`} />
              <span>Cognisense Engine</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCollapsed(true);
              }}
              className="text-[10px] bg-white border border-slate-200 hover:bg-slate-100 px-2 py-0.5 rounded text-slate-500 transition"
            >
              Minimize
            </button>
          </div>

          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Connection status</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExtension(!connected);
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded text-[10px] font-semibold transition ${
                  connected
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200'
                }`}
              >
                <Power className="w-3 h-3" />
                {connected ? 'Syncing Active' : 'Disconnected'}
              </button>
            </div>

            {connected ? (
              <div className="bg-indigo-50/40 border border-indigo-100/30 p-2.5 rounded-lg space-y-2">
                <p className="text-[10px] font-medium text-indigo-950 flex items-center gap-1">
                  <RefreshCcw className="w-2.5 h-2.5 animate-spin text-indigo-500" />
                  Streaming meta-parameters...
                </p>
                <p className="text-[9px] text-indigo-600/80 leading-relaxed">
                  Analyzing micro-shifts on system input timings. Full privacy locked.
                </p>
              </div>
            ) : (
              <div className="text-[10px] text-slate-400 leading-relaxed">
                Extension components idle. Data aggregation stops immediately.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
