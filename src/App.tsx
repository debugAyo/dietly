import React, { useState } from 'react';
import { ViewState } from './types';
import { LandingView } from './components/LandingView';
import { OnboardingView } from './components/OnboardingView';
import { DashboardView } from './components/DashboardView';
import { InfoPages } from './components/InfoPages';
import { LoginView } from './components/LoginView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [healthGoal, setHealthGoal] = useState<string>('diabetes');
  const [inventory, setInventory] = useState<string[]>(['Titus Fish', 'Ugu', 'Ofada Rice']);
  const [surname, setSurname] = useState<string>('Adebayo');

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {currentView === 'landing' && (
        <LandingView
          onStart={() => setCurrentView('onboarding')}
          onLogin={() => setCurrentView('login')}
          onNavigate={(view) => setCurrentView(view)}
        />
      )}

      {currentView === 'login' && (
        <LoginView
          onNavigate={(view) => setCurrentView(view)}
          onLoginSuccess={(s) => setSurname(s)}
        />
      )}

      {currentView === 'onboarding' && (
        <OnboardingView
          onComplete={(data) => {
            setHealthGoal(data.healthGoal);
            setInventory(data.inventory);
            setCurrentView('dashboard');
          }}
          onBack={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'dashboard' && (
        <DashboardView
          healthGoal={healthGoal}
          inventory={inventory}
          onLogout={() => setCurrentView('landing')}
          onReOnboard={() => setCurrentView('onboarding')}
          surname={surname}
        />
      )}

      {(currentView === 'about' || currentView === 'team' || currentView === 'clinical') && (
        <InfoPages
          view={currentView}
          onNavigate={(view) => setCurrentView(view)}
        />
      )}
    </div>
  );
}
