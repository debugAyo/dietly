import React from 'react';
import { X, ShieldCheck, Users, BookOpen, Sparkles, Award } from 'lucide-react';

interface InfoDrawerProps {
  section: 'about' | 'team' | 'clinical' | null;
  onClose: () => void;
}

export const InfoDrawer: React.FC<InfoDrawerProps> = ({ section, onClose }) => {
  if (!section) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 overflow-y-auto p-8 relative animate-slideLeft">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-8 pt-4">
          {/* 1. ABOUT US */}
          {section === 'about' && (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                About Dietly
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Bridging Indigenous Nutrition with AI</h2>
              
              <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-100 space-y-2">
                <h3 className="font-bold text-sm text-emerald-900">Our Mission</h3>
                <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                  "Bridging indigenous Nigerian nutrition with artificial intelligence."
                </p>
              </div>

              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  Dietly was built out of a simple observation: generic Western fitness and nutrition apps fail millions of Africans because they lack understanding of local staples, traditional market measurements (Derica, Mudu, cooking spoons), and indigenous superfoods like Ofada rice, Ugu, and Egusi.
                </p>
                <p>
                  We combine deep clinical nutrition research with advanced artificial intelligence to celebrate Nigerian heritage while delivering precise, health-optimizing meal planning for chronic disease prevention and vitality.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 mb-2" />
                  <h4 className="font-bold text-xs text-slate-900">Clinical-Grade</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Aligned with endocrinologists and dietitians.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <Sparkles className="w-6 h-6 text-emerald-600 mb-2" />
                  <h4 className="font-bold text-xs text-slate-900">100% Local</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Celebrating authentic Nigerian superfoods.</p>
                </div>
              </div>
            </div>
          )}

          {/* 2. THE TEAM */}
          {section === 'team' && (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                Who We Are
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Meet the Core Team</h2>
              <p className="text-xs text-slate-600">Engineers, designers, and clinical nutritionists dedicated to African health.</p>

              <div className="space-y-4 pt-2">
                {/* Team Member 1 */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-slate-900">Olajide Ayomide Evidence</h3>
                    <span className="text-xs px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded-lg font-semibold">Tech Lead</span>
                  </div>
                  <p className="text-xs text-emerald-700 font-medium">Mechatronics & Software Architecture</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Spearheading full-stack engineering, Gemini AI integration, and responsive web systems architecture for Dietly.
                  </p>
                </div>

                {/* Team Member 2 */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-slate-900">Product & Design</h3>
                    <span className="text-xs px-2.5 py-1 bg-teal-100 text-teal-900 rounded-lg font-semibold">UX</span>
                  </div>
                  <p className="text-xs text-teal-700 font-medium">UI/UX & Native Dietary Workflow</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Crafting intuitive, accessible interfaces tailored for seamless pantry management and recipe exploration.
                  </p>
                </div>

                {/* Team Member 3 */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-slate-900">Clinical Advisors</h3>
                    <span className="text-xs px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg font-semibold">Medical</span>
                  </div>
                  <p className="text-xs text-amber-700 font-medium">Nigerian Dietetics & Medical Reviewers</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Ensuring every algorithm and meal recommendation meets rigorous clinical standards for diabetes and metabolic care.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-3">
                <h4 className="font-bold text-xs text-emerald-900 uppercase tracking-wider">Our Core Values</h4>
                <ul className="space-y-2 text-xs text-emerald-800">
                  <li className="flex items-center gap-2">✓ <strong>Evidence-Based Nutrition:</strong> Backed by peer-reviewed metabolic science.</li>
                  <li className="flex items-center gap-2">✓ <strong>Locally Sourced Ingredients:</strong> Championing Nigerian agricultural markets.</li>
                  <li className="flex items-center gap-2">✓ <strong>Zero-Dependency Accessibility:</strong> Built for fast, frictionless web access.</li>
                </ul>
              </div>
            </div>
          )}

          {/* 3. CLINICAL GUIDES */}
          {section === 'clinical' && (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                Clinical Education
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Clinical Guides & Superfoods</h2>
              <p className="text-xs text-slate-600">Educational insights on Nigerian staples and metabolic health.</p>

              <div className="space-y-4 pt-2">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h3 className="font-bold text-sm text-slate-900">1. Glycemic Index of Nigerian Staples</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Unpolished Brown Ofada rice has a significantly lower glycemic index (GI ~50) compared to polished white rice (GI ~73), slowing glucose absorption and protecting insulin sensitivity.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h3 className="font-bold text-sm text-slate-900">2. Traditional Superfoods & Metabolic Benefits</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Ugu (Pumpkin Leaves):</strong> Rich in iron and folate.<br />
                    <strong>Garden Egg:</strong> High potassium and low sodium for blood pressure.<br />
                    <strong>Iru (Locust Beans):</strong> Natural probiotic for gut microbiome health.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h3 className="font-bold text-sm text-slate-900">3. Standard Market Metrics Converter</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>1 Derica:</strong> Approx. 1.2 kg of dry grains (Rice / Beans).<br />
                    <strong>1 Mudu:</strong> Approx. 3.5 kg.<br />
                    <strong>1 Cooking Spoon:</strong> Approx. 15 ml of unrefined palm oil.<br />
                    <strong>1 Milk Cup (Titus cup):</strong> Approx. 250g.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="pt-8 border-t border-slate-200 mt-8">
          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-colors"
          >
            Close & Return
          </button>
        </div>
      </div>
    </div>
  );
};
