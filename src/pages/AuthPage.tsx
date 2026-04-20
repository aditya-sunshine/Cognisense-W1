import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Brain, Lock } from 'lucide-react';

interface AuthPageProps {
  type: 'login' | 'signup';
}

export const AuthPage: React.FC<AuthPageProps> = ({ type }) => {
  const { login, signup, setPage } = useApp();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    if (type === 'login') {
      login(email);
    } else {
      signup(name || email.split('@')[0], email);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div
          onClick={() => setPage('landing')}
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 cursor-pointer"
        >
          <Brain className="w-6 h-6" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900">
          {type === 'login' ? 'Welcome back' : 'Start tracking balance'}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {type === 'login' ? 'Input active parameters.' : 'Analyze cognitive loads securely.'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-slate-200/50 sm:rounded-2xl sm:px-10">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {type === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-slate-700">Preferred Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Taylor"
                  className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-slate-50/40"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-slate-50/40"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Security Key</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-slate-50/40"
              />
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              {type === 'login' ? 'Securely Enter' : 'Begin Trial Period'}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-1 text-xs text-slate-400">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>"Your data belongs to you."</span>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <button
              onClick={() => setPage(type === 'login' ? 'signup' : 'login')}
              className="text-xs text-indigo-500 hover:text-indigo-600 transition"
            >
              {type === 'login'
                ? "Don't have a profile yet? Register here"
                : 'Already set up profiles? Authenticate here'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
