import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, Brain, LogOut, Settings, User, LayoutDashboard } from 'lucide-react';

export const Navigation: React.FC = () => {
  const { user, currentPage, setPage, logout } = useApp();

  const handleLogoClick = () => {
    if (user) {
      setPage('dashboard');
    } else {
      setPage('landing');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/70 border-b border-slate-100/80 transition-colors">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={handleLogoClick}>
          <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100">
            <Brain className="w-6 h-6" />
          </div>
          <span className="text-lg font-medium tracking-tight text-slate-800">Cognisense</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {!user ? (
            <>
              <a
                href="#how-it-works"
                onClick={() => setPage('landing')}
                className="text-sm text-slate-600 hover:text-indigo-600 transition"
              >
                How it works
              </a>
              <a
                href="#privacy"
                onClick={() => setPage('landing')}
                className="text-sm text-slate-600 hover:text-indigo-600 transition"
              >
                Privacy First
              </a>
              <a
                href="#pricing"
                onClick={() => setPage('landing')}
                className="text-sm text-slate-600 hover:text-indigo-600 transition"
              >
                Pricing
              </a>
            </>
          ) : (
            <>
              <button
                onClick={() => setPage('dashboard')}
                className={`flex items-center gap-1 text-sm ${
                  currentPage === 'dashboard' ? 'text-indigo-600 font-medium' : 'text-slate-600 hover:text-indigo-600'
                } transition`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setPage('settings')}
                className={`flex items-center gap-1 text-sm ${
                  currentPage === 'settings' ? 'text-indigo-600 font-medium' : 'text-slate-600 hover:text-indigo-600'
                } transition`}
              >
                <Settings className="w-4 h-4" />
                Preferences
              </button>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <button
                onClick={() => setPage('login')}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition px-3 py-1.5"
              >
                Sign In
              </button>
              <button
                onClick={() => setPage('signup')}
                className="text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg transition shadow-sm"
              >
                Start Trial
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4 border-l pl-4 border-slate-200">
              <span className="text-xs text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-emerald-600" />
                Data Safe
              </span>
              <button
                onClick={() => setPage('settings')}
                className="flex items-center justify-center rounded-full bg-slate-100 text-slate-600 w-8 h-8 hover:bg-slate-200 transition"
              >
                <User className="w-4 h-4" />
              </button>
              <button
                onClick={logout}
                className="text-slate-400 hover:text-slate-600 transition"
                title="Log out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
