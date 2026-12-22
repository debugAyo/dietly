import React from 'react';
import { Leaf, ArrowRight, ShieldCheck, Sparkles, Utensils, Sun } from 'lucide-react';
import { ViewState } from '../types';

interface LandingViewProps {
  onStart: () => void;
  onLogin: () => void;
  onNavigate: (view: ViewState) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStart, onLogin, onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col justify-between">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Leaf className="w-5 h-5" />
            </div>
            <span>Diet<span className="text-emerald-600">ly</span></span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button onClick={() => onNavigate('about')} className="hover:text-emerald-700 transition-colors">About Us</button>
            <button onClick={() => onNavigate('team')} className="hover:text-emerald-700 transition-colors">The Team</button>
            <button onClick={() => onNavigate('clinical')} className="hover:text-emerald-700 transition-colors">Clinical Guides</button>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={onLogin}
              className="text-xs font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
            >
              Log in
            </button>
            <button
              onClick={onStart}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all"
            >
              Get started →
            </button>
          </div>
        </div>
      </header>

      {/* Split-screen Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Food as medicine</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-slate-900">
              Eat well.
            </h1>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-[#059669]">
              Stay healthy.
            </h1>
          </div>

          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            Tell us about your health and the food you have. We'll show you Nigerian meals that help your body, using authentic local ingredients and traditional measurements.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onStart}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-base shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
            >
              <span>Get started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onLogin}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors text-center sm:text-left"
            >
              Have an account? Log in
            </button>
          </div>

          {/* Social Proof / Metrics below CTA */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/80">
            <div>
              <p className="text-2xl font-bold text-slate-900 font-mono">100%</p>
              <p className="text-xs text-slate-500 font-medium">Authentic Nigerian</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 font-mono">50+</p>
              <p className="text-xs text-slate-500 font-medium">Local Superfoods</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#059669] font-mono">Clinical</p>
              <p className="text-xs text-slate-500 font-medium">Nutrition Aligned</p>
            </div>
          </div>
        </div>

        {/* Right Column: Floating interactive preview card */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-3xl blur-2xl -z-10"></div>
          
          <div className="bg-white rounded-3xl p-6 shadow-2xl shadow-slate-900/10 border border-slate-200/80 relative space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Today's meal for you
              </span>
              <span className="text-xs font-semibold text-slate-400 font-mono">320 kcal · 98% Health</span>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">Ugu Soup with Brown Rice</h3>
              <p className="text-sm text-slate-600 mt-1">
                Rich in iron, potassium, and slow-release complex carbohydrates.
              </p>
            </div>

            {/* Ingredient pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium">Ugu leaves</span>
              <span className="text-slate-300">·</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium">Garden egg</span>
              <span className="text-slate-300">·</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium">Titus Fish</span>
            </div>

            {/* Benefit block */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Good for blood sugar & immunity</span>
              </div>
              <p className="text-xs text-emerald-700 leading-relaxed">
                High dietary fiber and omega-3 fatty acids stabilize postprandial glucose levels.
              </p>
            </div>

            {/* Offset floating badge at bottom-left */}
            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-800">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-xs font-bold">+ Ginger & garlic</p>
                <p className="text-[10px] text-slate-400">Immune boost formula</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sub-section: How Dietly Works */}
      <section className="bg-slate-50/80 border-t border-slate-200/80 py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight">How Dietly Works</h2>
            <p className="text-slate-600 text-sm">Three simple steps to transform your health with traditional Nigerian superfoods.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-emerald-600 font-mono">STEP 01</span>
              <h3 className="text-lg font-bold">Select Health Goal</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Choose your clinical focus like blood sugar management, weight control, or immunity.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-emerald-600 font-mono">STEP 02</span>
              <h3 className="text-lg font-bold">Input Kitchen Inventory</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Pick local Nigerian ingredients you have at home using our hybrid search and categorical pills.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-emerald-600 font-mono">STEP 03</span>
              <h3 className="text-lg font-bold">Get Custom Plan</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Receive clinician-aligned recipes with traditional measurements like Derica, Mudu, and cooking spoons.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Utensils className="w-4 h-4 text-emerald-600" />
            <span>Dietly Nigeria</span>
          </div>
          <p>© {new Date().getFullYear()} Dietly Inc. Food as medicine.</p>
        </div>
      </footer>
    </div>
  );
};
