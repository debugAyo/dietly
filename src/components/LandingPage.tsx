import React from 'react';
import { Sparkles, Heart, ShieldCheck, ArrowRight, Utensils, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onOpenPage?: (page: 'about' | 'clinical' | 'dietitians' | 'pricing') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Food as medicine</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
            Eat well.{' '}
            <span className="text-emerald-600 block sm:inline">Stay healthy.</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            Tell us about your health and the food you have. We'll show you Nigerian meals that help your body, using authentic local ingredients and traditional measurements.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onGetStarted}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-base shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
            >
              <span>Get started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onLogin}
              className="px-6 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-base transition-colors text-center"
            >
              Have an account? Log in
            </button>
          </div>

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
              <p className="text-2xl font-bold text-emerald-600 font-mono">Clinical</p>
              <p className="text-xs text-slate-500 font-medium">Nutrition Aligned</p>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Preview Card */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-3xl blur-2xl -z-10"></div>
          
          <div className="bg-white rounded-3xl p-6 shadow-2xl shadow-slate-900/10 border border-slate-200/80 relative space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Recommended Meal
              </span>
              <span className="text-xs font-semibold text-slate-400 font-mono">320 kcal · 98% Health</span>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-900">Ugu Soup with Brown Rice</h3>
              <p className="text-sm text-slate-600 mt-1">
                Rich in iron, potassium, and slow-release complex carbohydrates.
              </p>
            </div>

            {/* Tags (Unboxed clean text or quiet clean pills) */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium">Ugu leaves</span>
              <span className="text-slate-300">·</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium">Garden egg</span>
              <span className="text-slate-300">·</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium">Titus Fish</span>
            </div>

            {/* Health benefit block */}
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Good for blood sugar & immunity</span>
              </div>
              <p className="text-xs text-emerald-700 leading-relaxed">
                High dietary fiber and omega-3 fatty acids stabilize postprandial glucose levels.
              </p>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-800">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-xs font-bold">+ Ginger & garlic</p>
                <p className="text-[10px] text-slate-400">Immune boost formula</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-slate-50/60 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">How Dietly Works</h2>
            <p className="text-slate-600">Three simple steps to transform your health with the Nigerian food you already love.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg font-mono">
                01
              </div>
              <h3 className="text-xl font-bold text-slate-900">Set Health Goal</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Choose your wellness focus—whether managing blood sugar, weight control, heart health, or immunity.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg font-mono">
                02
              </div>
              <h3 className="text-xl font-bold text-slate-900">Input Pantry Items</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select local Nigerian ingredients you have in your kitchen, from yam and garri to Titus fish, ugu, and palm oil.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg font-mono">
                03
              </div>
              <h3 className="text-xl font-bold text-slate-900">Get Custom Recipes</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Receive AI-powered, clinician-aligned Nigerian recipes complete with traditional measurements and health benefits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 bg-white text-center text-sm text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Utensils className="w-4 h-4 text-emerald-600" />
            <span>Dietly Nigeria</span>
          </div>
          <p>© {new Date().getFullYear()} Dietly Inc. All rights reserved. Food as medicine.</p>
        </div>
      </footer>
    </div>
  );
};
