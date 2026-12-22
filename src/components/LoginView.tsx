import React, { useState } from 'react';
import { Leaf, ArrowRight, ArrowLeft, Lock, Loader2, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { ViewState, UserProfile } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface LoginViewProps {
  onNavigate: (view: ViewState) => void;
  onLoginSuccess: (profile: UserProfile) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onNavigate, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [identifier, setIdentifier] = useState(''); // email or username on login
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(() =>
    typeof window !== 'undefined' && window.location.search.includes('verified=1')
      ? 'Email confirmed! You can now log in with your email or username.'
      : ''
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!isSupabaseConfigured) {
      setError('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env or Vercel Environment Variables.');
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'signup') {
        const cleanUsername = username.trim().replace(/^@/, '');
        if (!cleanUsername || cleanUsername.length < 3) {
          setError('Username must be at least 3 characters.');
          return;
        }
        if (!/^[a-zA-Z0-9._-]+$/.test(cleanUsername)) {
          setError('Username can only contain letters, numbers, dots, underscores, and hyphens.');
          return;
        }

        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/?verified=1`,
            data: {
              username: cleanUsername,
              full_name: fullName.trim() || cleanUsername,
              surname: fullName.trim().split(/\s+/).slice(-1)[0] || cleanUsername,
            },
          },
        });

        if (signUpError) {
          setError(signUpError.message);
          return;
        }

        // Only show the optional Welcome rolling cards once for newly created accounts
        sessionStorage.setItem('dietly_new_signup', '1');

        if (!data.session) {
          setNotice('Account created! Please check your email to confirm your account before logging in.');
          setMode('login');
          setIdentifier(email.trim());
          setPassword('');
          return;
        }

        onLoginSuccess({
          id: data.user?.id,
          username: cleanUsername,
          name: fullName.trim() || cleanUsername,
          surname: fullName.trim().split(/\s+/).slice(-1)[0] || cleanUsername,
          email: data.user?.email || email.trim(),
          role: 'user',
          healthGoals: ['diabetes'],
          pantry: ['Titus Fish', 'Ugu', 'Ofada Rice'],
        });
        onNavigate('dashboard');
      } else {
        let loginEmail = identifier.trim();
        if (!loginEmail) {
          setError('Please enter your email or username.');
          return;
        }

        // If user entered a username instead of an email, look it up via the Supabase RPC
        if (!loginEmail.includes('@')) {
          const { data: resolvedEmail, error: rpcError } = await supabase.rpc(
            'get_email_by_username',
            { p_username: loginEmail }
          );
          if (rpcError || !resolvedEmail) {
            setError('No account found with that username.');
            return;
          }
          loginEmail = resolvedEmail;
        }

        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: loginEmail,
          password,
        });

        if (signInError || !data.user) {
          const msg = signInError?.message || '';
          if (/invalid login credentials/i.test(msg)) {
            setError('Incorrect email/username or password. Please check and try again.');
          } else if (/email not confirmed/i.test(msg)) {
            setError('Please confirm your email address from your inbox before logging in.');
          } else {
            setError(msg || 'Incorrect email/username or password.');
          }
          return;
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('username, full_name, surname, email, role, health_goal, inventory')
          .eq('id', data.user.id)
          .maybeSingle();

        onLoginSuccess({
          id: data.user.id,
          username: profile?.username || undefined,
          name: profile?.full_name || data.user.user_metadata?.full_name || data.user.email || 'User',
          surname: profile?.surname || profile?.full_name?.split(/\s+/).slice(-1)[0] || 'User',
          email: profile?.email || data.user.email || loginEmail,
          role: (profile?.role as UserProfile['role']) || 'user',
          healthGoals: profile?.health_goal ? [profile.health_goal] : ['diabetes'],
          pantry: Array.isArray(profile?.inventory) && profile.inventory.length > 0
            ? profile.inventory
            : ['Titus Fish', 'Ugu', 'Ofada Rice'],
        });
        onNavigate('dashboard');
      }
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setNotice('');
    if (!isSupabaseConfigured) {
      setError('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env or Vercel Environment Variables.');
      return;
    }

    setIsLoading(true);
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (oauthError) {
        setError(oauthError.message);
        setIsLoading(false);
      }
    } catch (err: any) {
      setError(err?.message || 'Google Sign-In failed.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col justify-between">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-slate-900 group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5" />
            </div>
            <span>Diet<span className="text-emerald-600">ly</span></span>
          </button>

          <button
            onClick={() => onNavigate('landing')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      {/* Main Content: Centered Auth Card (Dr. Nkechi chat is gated behind login) */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-2 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
              <Lock className="w-3.5 h-3.5" />
              Secure Access
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900">
              {mode === 'login' ? 'Log in to Dietly' : 'Create your Dietly account'}
            </h1>
            <p className="text-xs text-slate-500">
              Sign in to access your personalized pantry, meal plans, and Dr. Nkechi AI chat.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <div>
                <p className="font-semibold">Supabase setup required</p>
                <p className="text-amber-800 mt-0.5">
                  Add <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
                  <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> to <code className="font-mono">.env</code> (and Vercel).
                </p>
              </div>
            </div>
          )}

          {notice && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {/* Google Sign-In */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold text-sm flex items-center justify-center gap-3 transition-colors disabled:opacity-60"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink-0 mx-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              or with {mode === 'login' ? 'email / username' : 'email'}
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' ? (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="e.g. Adebayo Okafor"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="e.g. adebayo_ng"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email or Username
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  placeholder="you@example.com or adebayo_ng"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{mode === 'login' ? 'Signing in...' : 'Creating account...'}</span>
                </>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Access Dashboard' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </form>

          <p className="text-center text-xs text-slate-500">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
                setNotice('');
              }}
              className="text-emerald-600 font-semibold hover:underline"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};
