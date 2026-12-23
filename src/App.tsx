import React, { useEffect, useRef, useState } from 'react';
import { ViewState, UserProfile } from './types';
import { LandingView } from './components/LandingView';
import { OnboardingView } from './components/OnboardingView';
import { DashboardView } from './components/DashboardView';
import { InfoPages } from './components/InfoPages';
import { LoginView } from './components/LoginView';
import { WelcomeOnboardingModal } from './components/WelcomeOnboardingModal';
import { LoadingScreen } from './components/LoadingScreen';
import { supabase, isSupabaseConfigured } from './lib/supabase';

const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes of inactivity
const WARNING_BEFORE_MS = 60 * 1000; // Show warning banner 60 seconds before logout

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [healthGoal, setHealthGoal] = useState<string>('diabetes');
  const [inventory, setInventory] = useState<string[]>(['Titus Fish', 'Ugu', 'Ofada Rice']);
  const [authReady, setAuthReady] = useState<boolean>(!isSupabaseConfigured);
  const [showWelcomeTour, setShowWelcomeTour] = useState<boolean>(false);
  const [showLoginLoader, setShowLoginLoader] = useState<boolean>(false);
  const [timeoutWarning, setTimeoutWarning] = useState<number | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const loadProfile = async (userId: string, email?: string, metadata?: Record<string, any>) => {
      const { data: v4Profile } = await supabase
        .from('profiles')
        .select(
          'username, full_name, surname, email, role, health_goal, inventory, avatar_url, dietary_preference, onboarding_completed, bio, phone, location, age, height_cm, weight_kg, activity_level, allergies, household_size'
        )
        .eq('id', userId)
        .maybeSingle();

      // Fallback if v2/v3/v4 migrations haven't been run yet
      let baseProfile: any = v4Profile;
      if (!v4Profile) {
        const { data: v3Profile } = await supabase
          .from('profiles')
          .select(
            'username, full_name, surname, email, role, health_goal, inventory, avatar_url, dietary_preference, onboarding_completed, bio, phone, location, age, height_cm, weight_kg, activity_level, allergies'
          )
          .eq('id', userId)
          .maybeSingle();
        baseProfile = v3Profile;
      }
      if (!baseProfile) {
        const { data: v2Profile } = await supabase
          .from('profiles')
          .select(
            'username, full_name, surname, email, role, health_goal, inventory, avatar_url, dietary_preference, onboarding_completed'
          )
          .eq('id', userId)
          .maybeSingle();
        baseProfile = v2Profile;
      }
      if (!baseProfile) {
        const { data: legacy } = await supabase
          .from('profiles')
          .select('username, full_name, surname, email, role, health_goal, inventory')
          .eq('id', userId)
          .maybeSingle();
        baseProfile = legacy;
      }

      const resolvedGoal = baseProfile?.health_goal || 'diabetes';
      const resolvedInventory =
        Array.isArray(baseProfile?.inventory) && baseProfile.inventory.length > 0
          ? baseProfile.inventory
          : ['Titus Fish', 'Ugu', 'Ofada Rice'];
      const fullName =
        baseProfile?.full_name || metadata?.full_name || metadata?.name || email || 'User';
      const onboardingCompleted = Boolean(baseProfile?.onboarding_completed);

      setHealthGoal(resolvedGoal);
      setInventory(resolvedInventory);
      setUser({
        id: userId,
        username: baseProfile?.username || undefined,
        name: fullName,
        surname: baseProfile?.surname || fullName.split(/\s+/).slice(-1)[0],
        email: baseProfile?.email || email || '',
        role: (baseProfile?.role as UserProfile['role']) || 'user',
        avatarUrl: baseProfile?.avatar_url || undefined,
        dietaryPreference: baseProfile?.dietary_preference || 'None',
        onboardingCompleted,
        bio: baseProfile?.bio || undefined,
        phone: baseProfile?.phone || undefined,
        location: baseProfile?.location || undefined,
        age: baseProfile?.age ?? undefined,
        heightCm: baseProfile?.height_cm ? Number(baseProfile.height_cm) : undefined,
        weightKg: baseProfile?.weight_kg ? Number(baseProfile.weight_kg) : undefined,
        activityLevel: baseProfile?.activity_level || 'moderate',
        allergies: Array.isArray(baseProfile?.allergies) ? baseProfile.allergies : [],
        householdSize: baseProfile?.household_size ? Number(baseProfile.household_size) : 2,
        healthGoals: [resolvedGoal],
        pantry: resolvedInventory,
      });

      // Only show the optional Welcome rolling cards once for newly created signups
      const isNewSignup =
        typeof window !== 'undefined' && sessionStorage.getItem('dietly_new_signup') === '1';
      if (isNewSignup && !onboardingCompleted) {
        sessionStorage.removeItem('dietly_new_signup');
        setShowWelcomeTour(true);
      }
    };

    const isVerifiedRedirect =
      typeof window !== 'undefined' && window.location.search.includes('verified=1');

    supabase.auth.getSession().then(async ({ data }) => {
      if (isVerifiedRedirect) {
        window.history.replaceState({}, '', window.location.pathname);
        if (data.session) {
          await supabase.auth.signOut();
        }
        setUser(null);
        setCurrentView('login');
        setAuthReady(true);
        return;
      }
      if (data.session?.user) {
        await loadProfile(
          data.session.user.id,
          data.session.user.email,
          data.session.user.user_metadata
        );
      }
      setAuthReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        // Defer profile query to avoid holding Supabase's auth lock inside onAuthStateChange
        setTimeout(() => {
          loadProfile(session.user.id, session.user.email, session.user.user_metadata);
        }, 0);
        if (event === 'SIGNED_IN') {
          lastActivityRef.current = Date.now();
          setTimeoutWarning(null);
          setCurrentView((prev) => (prev === 'login' ? 'dashboard' : prev));
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setShowWelcomeTour(false);
        setTimeoutWarning(null);
        setCurrentView((prev) => (prev === 'dashboard' ? 'login' : prev));
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Inactivity session timeout (30 min idle, 60s warning countdown)
  useEffect(() => {
    if (!user) {
      setTimeoutWarning(null);
      return;
    }

    lastActivityRef.current = Date.now();
    const markActive = () => {
      lastActivityRef.current = Date.now();
      setTimeoutWarning(null);
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((evt) => window.addEventListener(evt, markActive, { passive: true }));

    const interval = setInterval(async () => {
      const idleMs = Date.now() - lastActivityRef.current;
      const remainingMs = SESSION_TIMEOUT_MS - idleMs;

      if (remainingMs <= 0) {
        setTimeoutWarning(null);
        if (isSupabaseConfigured) {
          await supabase.auth.signOut();
        }
        setUser(null);
        setShowWelcomeTour(false);
        setCurrentView('login');
      } else if (remainingMs <= WARNING_BEFORE_MS) {
        setTimeoutWarning(Math.ceil(remainingMs / 1000));
      } else {
        setTimeoutWarning(null);
      }
    }, 1000);

    return () => {
      clearInterval(interval);
      events.forEach((evt) => window.removeEventListener(evt, markActive));
    };
  }, [user]);

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setShowWelcomeTour(false);
    setTimeoutWarning(null);
    setCurrentView('landing');
  };

  const handleOpenLogin = async () => {
    // Always ask for credentials when clicking Log in for security
    if (isSupabaseConfigured && user) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setShowWelcomeTour(false);
    setTimeoutWarning(null);
    setCurrentView('login');
  };

  const handleNavigate = (view: ViewState) => {
    if (view === 'login') {
      handleOpenLogin();
      return;
    }
    if (view === 'dashboard' && !user) {
      setCurrentView('login');
      return;
    }
    setCurrentView(view);
  };

  const handleOnboardingComplete = async (data: {
    healthGoal: string;
    inventory: string[];
    dietaryPreference?: string;
  }) => {
    setHealthGoal(data.healthGoal);
    setInventory(data.inventory);

    if (user?.id && isSupabaseConfigured) {
      await supabase
        .from('profiles')
        .update({
          health_goal: data.healthGoal,
          inventory: data.inventory,
          dietary_preference: data.dietaryPreference || user.dietaryPreference || 'None',
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      setUser((prev) =>
        prev
          ? {
              ...prev,
              healthGoals: [data.healthGoal],
              pantry: data.inventory,
              dietaryPreference: data.dietaryPreference || prev.dietaryPreference,
              onboardingCompleted: true,
            }
          : prev
      );
      setShowWelcomeTour(false);
      setCurrentView('dashboard');
    } else {
      setCurrentView('login');
    }
  };

  const handleSkipWelcome = async () => {
    setShowWelcomeTour(false);
    if (user?.id && isSupabaseConfigured) {
      await supabase
        .from('profiles')
        .update({ onboarding_completed: true, updated_at: new Date().toISOString() })
        .eq('id', user.id);
      setUser((prev) => (prev ? { ...prev, onboardingCompleted: true } : prev));
    }
  };

  const handleProfileUpdated = (updated: UserProfile) => {
    setUser(updated);
    if (updated.healthGoals[0]) setHealthGoal(updated.healthGoals[0]);
    if (updated.pantry.length > 0) setInventory(updated.pantry);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#fcfdfd] flex items-center justify-center text-xs text-slate-400">
        Starting Dietly...
      </div>
    );
  }

  if (showLoginLoader && user) {
    return (
      <LoadingScreen
        userName={(user.name || user.username || 'Friend').split(/\s+/)[0]}
        durationMs={4500}
        onDone={() => setShowLoginLoader(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Session timeout warning banner */}
      {timeoutWarning !== null && user && (
        <div className="fixed bottom-5 right-5 z-[60] max-w-sm bg-slate-900 text-white px-5 py-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4">
          <div className="text-xs leading-relaxed">
            <p className="font-bold text-amber-300">Session expiring soon</p>
            <p className="text-slate-300">
              Logging out in <span className="font-mono font-bold">{timeoutWarning}s</span> due to inactivity.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              lastActivityRef.current = Date.now();
              setTimeoutWarning(null);
            }}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0"
          >
            Stay signed in
          </button>
        </div>
      )}

      {currentView === 'landing' && (
        <LandingView
          onStart={() => setCurrentView('onboarding')}
          onLogin={handleOpenLogin}
          onNavigate={handleNavigate}
        />
      )}

      {currentView === 'login' && (
        <LoginView
          onNavigate={handleNavigate}
          onLoginSuccess={(profile) => {
            setUser(profile);
            if (profile.healthGoals[0]) setHealthGoal(profile.healthGoals[0]);
            if (profile.pantry.length > 0) setInventory(profile.pantry);
            setShowLoginLoader(true);
            setCurrentView('dashboard');
          }}
        />
      )}

      {currentView === 'onboarding' && (
        <OnboardingView
          onComplete={handleOnboardingComplete}
          onBack={() => setCurrentView(user ? 'dashboard' : 'landing')}
        />
      )}

      {currentView === 'dashboard' && user && (
        <>
          <DashboardView
            user={user}
            healthGoal={healthGoal}
            inventory={inventory}
            onLogout={handleLogout}
            onReOnboard={() => setCurrentView('onboarding')}
            onProfileUpdated={handleProfileUpdated}
            onReplayTour={() => setShowWelcomeTour(true)}
          />
          <WelcomeOnboardingModal
            isOpen={showWelcomeTour}
            firstName={(user.name || 'Friend').split(/\s+/)[0]}
            initialGoal={healthGoal}
            initialPantry={inventory}
            initialPreference={user.dietaryPreference}
            onComplete={handleOnboardingComplete}
            onSkip={handleSkipWelcome}
          />
        </>
      )}

      {currentView === 'dashboard' && !user && (
        <LoginView
          onNavigate={handleNavigate}
          onLoginSuccess={(profile) => {
            setUser(profile);
            setCurrentView('dashboard');
          }}
        />
      )}

      {(currentView === 'about' || currentView === 'team' || currentView === 'clinical') && (
        <InfoPages view={currentView} onNavigate={handleNavigate} />
      )}
    </div>
  );
}
