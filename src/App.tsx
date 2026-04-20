import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExtensionPage } from './pages/ExtensionPage';
import { SettingsPage } from './pages/SettingsPage';
import { ExtensionWidget } from './components/ExtensionWidget';

const PageRenderer: React.FC = () => {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'landing':
      return <LandingPage />;
    case 'login':
      return <AuthPage type="login" />;
    case 'signup':
      return <AuthPage type="signup" />;
    case 'dashboard':
      return <DashboardPage />;
    case 'extension':
      return <ExtensionPage />;
    case 'settings':
      return <SettingsPage />;
    default:
      return <LandingPage />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen bg-slate-50/50 selection:bg-indigo-100 selection:text-indigo-900 select-none">
        <Navigation />
        <main className="flex-grow">
          <PageRenderer />
        </main>
        <ExtensionWidget />
        <Footer />
      </div>
    </AppProvider>
  );
}
