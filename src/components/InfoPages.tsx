import React from 'react';
import { Leaf, ShieldCheck, Users, BookOpen, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { ViewState } from '../types';

interface InfoPagesProps {
  view: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const InfoPages: React.FC<InfoPagesProps> = ({ view, onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col justify-between">
      {/* Full Header Navigation */}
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

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              onClick={() => onNavigate('landing')}
              className={`transition-colors ${view === 'landing' ? 'text-emerald-700 font-semibold' : 'hover:text-emerald-700'}`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`transition-colors ${view === 'about' ? 'text-emerald-700 font-semibold' : 'hover:text-emerald-700'}`}
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate('team')}
              className={`transition-colors ${view === 'team' ? 'text-emerald-700 font-semibold' : 'hover:text-emerald-700'}`}
            >
              The Team
            </button>
            <button
              onClick={() => onNavigate('clinical')}
              className={`transition-colors ${view === 'clinical' ? 'text-emerald-700 font-semibold' : 'hover:text-emerald-700'}`}
            >
              Clinical Guides
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('landing')}
              className="text-xs font-semibold text-slate-700 hover:text-emerald-600 transition-colors hidden sm:block"
            >
              Log in
            </button>
            <button
              onClick={() => onNavigate('onboarding')}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all"
            >
              Get started →
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl mx-auto px-6 py-16 w-full space-y-12 animate-fadeIn">
        {/* Back Button */}
        <div>
          <button
            onClick={() => onNavigate('landing')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* 1. ABOUT US PAGE */}
        {view === 'about' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                About Us
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Bridging Indigenous Nigerian Nutrition with Artificial Intelligence
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Dietly was founded to solve a major oversight in digital health: generic Western calorie trackers fail African diets. We celebrate indigenous staples like Ofada rice, Ugu, and Egusi while providing clinical-grade health management.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                <h3 className="font-bold text-lg text-slate-900">Clinical-Grade Standards</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every recipe and ingredient ratio is designed in consultation with certified endocrinologists and Nigerian clinical dietitians.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <Sparkles className="w-8 h-8 text-emerald-600" />
                <h3 className="font-bold text-lg text-slate-900">Traditional Measurements</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We honor familiar kitchen metrics—Derica, Mudu, cooking spoons, and milk cups—so cooking healthy is second nature.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. THE TEAM PAGE */}
        {view === 'team' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                Who We Are
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Meet the Dietly Team</h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                A passionate collective of software architects, product designers, and clinical researchers committed to African health innovation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 pt-4">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl text-slate-900">Omachono Noah</h3>
                  <span className="text-xs px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full font-semibold">Product Lead</span>
                </div>
                <p className="text-sm font-semibold text-emerald-700">Product Strategy & Dietary Workflows</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Leading product vision, user journey mapping, and feature roadmap execution for personalized Nigerian nutrition.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl text-slate-900">Olajide Ayomide</h3>
                  <span className="text-xs px-3 py-1 bg-teal-100 text-teal-900 rounded-full font-semibold">Tech Lead</span>
                </div>
                <p className="text-sm font-semibold text-teal-700">Software Development Lead</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Leading full-stack engineering, Gemini AI integration, and robust system architecture to deliver seamless user experiences.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl text-slate-900">Product & Design</h3>
                  <span className="text-xs px-3 py-1 bg-teal-100 text-teal-900 rounded-full font-semibold">UX</span>
                </div>
                <p className="text-sm font-semibold text-teal-700">UI/UX & Native Dietary Workflow</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Crafting accessible, high-fidelity interfaces tailored for intuitive pantry management and recipe generation.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl text-slate-900">Clinical Advisors</h3>
                  <span className="text-xs px-3 py-1 bg-amber-100 text-amber-900 rounded-full font-semibold">Medical</span>
                </div>
                <p className="text-sm font-semibold text-amber-700">Nigerian Dietetics & Medical Reviewers</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ensuring that all nutritional guidelines and glycemic calculations meet rigorous medical standards.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. CLINICAL GUIDES PAGE */}
        {view === 'clinical' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                Clinical Education
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Clinical Guides & Superfoods</h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Evidence-based educational resources on Nigerian staples, glycemic index comparison, and market metrics.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <h3 className="text-xl font-bold text-slate-900">Glycemic Index of Nigerian Staples</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Unpolished brown Ofada rice has a significantly lower glycemic index (~50) compared to polished white rice (~73), preventing sharp blood sugar spikes and supporting sustained insulin sensitivity.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <h3 className="text-xl font-bold text-slate-900">Traditional Superfoods & Metabolic Benefits</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong>Ugu (Pumpkin Leaves):</strong> Abundant in iron, folate, and antioxidants.<br />
                  <strong>Garden Egg:</strong> Exceptional potassium-to-sodium ratio for cardiovascular health.<br />
                  <strong>Iru (Locust Beans):</strong> Natural probiotics supporting gut microbiome diversity.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-3">
                <h3 className="text-xl font-bold text-slate-900">Standard Market Metrics Converter</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong>1 Derica:</strong> Approx. 1.2 kg of dry grains (Rice / Beans).<br />
                  <strong>1 Mudu:</strong> Approx. 3.5 kg.<br />
                  <strong>1 Cooking Spoon:</strong> Approx. 15 ml of unrefined palm oil.<br />
                  <strong>1 Milk Cup (Titus cup):</strong> Approx. 250g.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Dietly Nigeria</span>
          </div>
          <p>© {new Date().getFullYear()} Dietly Inc. Food as medicine.</p>
        </div>
      </footer>
    </div>
  );
};
