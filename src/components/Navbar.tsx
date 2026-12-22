import React from 'react';
import { Leaf, User, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentUser: UserProfile | null;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogout: () => void;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  onOpenPage: (page: 'about' | 'clinical' | 'dietitians' | 'pricing') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onOpenAuth,
  onLogout,
  activeTab,
  setActiveTab,
  onOpenPage,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10">
      {/* Scrolling Review Ticker Banner */}
      <div className="bg-emerald-900 text-emerald-100 py-1.5 px-6 text-xs font-medium overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee flex items-center gap-12 tracking-wide">
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400 font-bold">⭐ Verified Success:</span> "Dietly's Ofada rice & Ugu meal plan helped stabilize my blood sugar within 3 weeks!" — Dr. Adebayo, Lagos
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400 font-bold">🌿 Food As Medicine:</span> "Authentic Nigerian nutrition with traditional Derica and cooking spoon measurements."
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-emerald-400 font-bold">👩🏽‍⚕️ Expert Telehealth:</span> "Book 1-on-1 virtual consultations with certified Nigerian clinical dietitians today."
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Brand wordmark */}
        <a href="/" className="flex items-center gap-2.5 text-slate-900 font-bold text-xl tracking-tight whitespace-nowrap shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5" />
          </div>
          <span>Diet<span className="text-emerald-600">ly</span></span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          {currentUser ? (
            <>
              <button
                onClick={() => setActiveTab?.('generator')}
                className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'generator' ? 'text-emerald-700 font-semibold' : 'hover:text-slate-900'}`}
              >
                Pantry & Generator
              </button>
              <button
                onClick={() => setActiveTab?.('tracker')}
                className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'tracker' ? 'text-emerald-700 font-semibold' : 'hover:text-slate-900'}`}
              >
                Health Tracker
              </button>
              <button
                onClick={() => setActiveTab?.('nutritionist')}
                className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'nutritionist' ? 'text-emerald-700 font-semibold' : 'hover:text-slate-900'}`}
              >
                AI Nutritionist
              </button>
              <button
                onClick={() => setActiveTab?.('library')}
                className={`transition-colors whitespace-nowrap shrink-0 ${activeTab === 'library' ? 'text-emerald-700 font-semibold' : 'hover:text-slate-900'}`}
              >
                Recipe Library
              </button>
            </>
          ) : (
            <>
              <button onClick={() => onOpenPage('about')} className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">About</button>
              <button onClick={() => onOpenPage('clinical')} className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">Clinical Guides</button>
              <button onClick={() => onOpenPage('dietitians')} className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">Dietitians & Telehealth</button>
              <button onClick={() => onOpenPage('pricing')} className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">Pricing</button>
            </>
          )}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => onOpenPage('dietitians')}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Book Telehealth</span>
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full">
                <User className="w-4 h-4 text-slate-700" />
                <span className="text-xs font-semibold text-slate-900">{currentUser.name}</span>
              </div>
              <button
                onClick={onLogout}
                className="px-3 py-2 text-xs font-medium text-slate-700 hover:text-red-600 transition-colors whitespace-nowrap shrink-0"
              >
                Log out
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth('login')}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0"
              >
                Log in
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all whitespace-nowrap shrink-0"
              >
                Get started →
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
