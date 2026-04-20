import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, MetricPoint, InteractionMetric } from '../types';

interface AppContextType {
  user: UserProfile | null;
  currentPage: 'landing' | 'login' | 'signup' | 'dashboard' | 'extension' | 'settings';
  metrics: MetricPoint[];
  liveInteraction: InteractionMetric;
  login: (email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  setPage: (page: 'landing' | 'login' | 'signup' | 'dashboard' | 'extension' | 'settings') => void;
  updatePlan: (plan: UserProfile['plan']) => void;
  toggleExtension: (connected: boolean) => void;
}

const defaultMetrics: MetricPoint[] = [
  { time: '08:00', workload: 32, stress: 25, fatigue: 18 },
  { time: '10:00', workload: 55, stress: 40, fatigue: 22 },
  { time: '12:00', workload: 78, stress: 62, fatigue: 45 },
  { time: '14:00', workload: 60, stress: 50, fatigue: 55 },
  { time: '16:00', workload: 82, stress: 68, fatigue: 63 },
  { time: '18:00', workload: 45, stress: 35, fatigue: 52 },
];

const defaultInteraction: InteractionMetric = {
  typingSpeed: 64,
  typingFluidity: 88,
  focusShiftFrequency: 14,
  inputPauses: 6,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'signup' | 'dashboard' | 'extension' | 'settings'>('landing');
  const [metrics, setMetrics] = useState<MetricPoint[]>(defaultMetrics);
  const [liveInteraction, setLiveInteraction] = useState<InteractionMetric>(defaultInteraction);

  // Simulate updating data if extension is "running"
  useEffect(() => {
    if (!user?.isExtensionConnected) return;

    const interval = setInterval(() => {
      setLiveInteraction((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        return {
          typingSpeed: Math.max(30, Math.min(110, prev.typingSpeed + change)),
          typingFluidity: Math.max(50, Math.min(100, prev.typingFluidity + (Math.random() > 0.5 ? 1 : -1))),
          focusShiftFrequency: Math.max(2, Math.min(30, prev.focusShiftFrequency + (Math.random() > 0.7 ? 1 : -1))),
          inputPauses: Math.max(1, Math.min(15, prev.inputPauses + (Math.random() > 0.6 ? 1 : -1))),
        };
      });

      setMetrics((prev) => {
        const last = prev[prev.length - 1];
        const now = new Date();
        const nextTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const nextWorkload = Math.max(10, Math.min(100, last.workload + (Math.floor(Math.random() * 11) - 5)));
        const nextStress = Math.max(10, Math.min(100, last.stress + (Math.floor(Math.random() * 9) - 4)));
        const nextFatigue = Math.max(10, Math.min(100, last.fatigue + (Math.floor(Math.random() * 7) - 2)));

        const updated = [...prev.slice(1), { time: nextTime, workload: nextWorkload, stress: nextStress, fatigue: nextFatigue }];
        return updated;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [user?.isExtensionConnected]);

  const login = (email: string) => {
    setUser({
      id: 'usr_1',
      name: email.split('@')[0],
      email,
      plan: 'none',
      isExtensionConnected: false,
    });
    setCurrentPage('dashboard');
  };

  const signup = (name: string, email: string) => {
    setUser({
      id: 'usr_2',
      name,
      email,
      plan: 'trial',
      trialEndDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      isExtensionConnected: false,
    });
    setCurrentPage('extension');
  };

  const logout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const updatePlan = (plan: UserProfile['plan']) => {
    if (user) {
      setUser({ ...user, plan });
    }
  };

  const toggleExtension = (connected: boolean) => {
    if (user) {
      setUser({ ...user, isExtensionConnected: connected });
    }
  };

  const setPage = (page: typeof currentPage) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        currentPage,
        metrics,
        liveInteraction,
        login,
        signup,
        logout,
        setPage,
        updatePlan,
        toggleExtension,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
