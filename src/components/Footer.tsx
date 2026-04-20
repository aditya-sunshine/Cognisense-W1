import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setPage } = useApp();

  return (
    <footer className="border-t border-slate-100 bg-slate-50 text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-medium text-slate-800">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              <span>Cognisense</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              A workspace awareness layer dedicated to cognitive health, privacy, and thoughtful attention tracking.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-3">Product</h4>
            <ul className="space-y-2 text-slate-500">
              <li>
                <button onClick={() => setPage('landing')} className="hover:text-indigo-600 transition">
                  How it works
                </button>
              </li>
              <li>
                <button onClick={() => setPage('landing')} className="hover:text-indigo-600 transition">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => setPage('extension')} className="hover:text-indigo-600 transition">
                  Browser Extension
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-3">Ethics & Rights</h4>
            <ul className="space-y-2 text-slate-500">
              <li>
                <span className="cursor-default">No Content Profiling</span>
              </li>
              <li>
                <span className="cursor-default">Full Local Processing</span>
              </li>
              <li>
                <span className="cursor-default">Opt-In Telemetry</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-800 mb-3">Support</h4>
            <ul className="space-y-2 text-slate-500">
              <li>
                <a href="mailto:support@cognisense.io" className="hover:text-indigo-600 transition">
                  Help Desk
                </a>
              </li>
              <li>
                <a href="#feedback" className="hover:text-indigo-600 transition">
                  General Feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200/50 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>&copy; {new Date().getFullYear()} Cognisense Inc. All rights reserved locally.</div>
          <div className="flex items-center gap-1">
            Made thoughtfully for human focus
            <Heart className="w-3 h-3 text-rose-300" />
          </div>
        </div>
      </div>
    </footer>
  );
};
