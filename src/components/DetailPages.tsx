import React from 'react';
import { X, ShieldCheck, BookOpen, Users, Award, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { Dietitian } from '../types';

interface DetailPagesProps {
  page: 'about' | 'clinical' | 'dietitians' | 'pricing' | null;
  onClose: () => void;
  onBookDietitian: (dietitian: Dietitian) => void;
}

export const DIETITIANS: Dietitian[] = [
  {
    id: 'det_1',
    name: 'Dr. Nkechi Okafor',
    title: 'Lead Clinical Nutritionist',
    specialty: 'Diabetes & Metabolic Health',
    rating: 4.9,
    reviewsCount: 128,
    image: '👩🏽‍⚕️',
    availableSlot: 'Today, 3:00 PM',
  },
  {
    id: 'det_2',
    name: 'Dr. Tunde Adebayo',
    title: 'Holistic Dietitian & Herbal Specialist',
    specialty: 'Cardiovascular & Blood Pressure',
    rating: 4.8,
    reviewsCount: 94,
    image: '👨🏾‍⚕️',
    availableSlot: 'Tomorrow, 10:00 AM',
  },
  {
    id: 'det_3',
    name: 'Mal. Amina Bello',
    title: 'Traditional African Superfoods Expert',
    specialty: 'Weight Management & Gut Health',
    rating: 5.0,
    reviewsCount: 156,
    image: '👩🏽‍🍳',
    availableSlot: 'Thursday, 2:00 PM',
  },
];

export const DetailPages: React.FC<DetailPagesProps> = ({ page, onClose, onBookDietitian }) => {
  if (!page) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-8 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto my-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. ABOUT NIGERIAN NUTRITION & FAQ */}
        {page === 'about' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                About Dietly Nigeria
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Food as Medicine: The Nigerian Heritage</h2>
              <p className="text-slate-600 leading-relaxed">
                Dietly bridges ancient Nigerian culinary wisdom with modern clinical nutrition. Our mission is to empower individuals to prevent and reverse lifestyle diseases using indigenous superfoods like Ugu, Ofada rice, Titus fish, scent leaf, and unripe plantain.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                <h3 className="font-bold text-slate-900">Clinically Aligned</h3>
                <p className="text-xs text-slate-600">Formulated with endocrinologists and certified Nigerian dietitians.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <Award className="w-8 h-8 text-emerald-600" />
                <h3 className="font-bold text-slate-900">100% Indigenous</h3>
                <p className="text-xs text-slate-600">Traditional measurements (Derica, Mudu, cooking spoons) preserved.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <Sparkles className="w-8 h-8 text-emerald-600" />
                <h3 className="font-bold text-slate-900">Gemini AI Powered</h3>
                <p className="text-xs text-slate-600">Instant custom meal planning based on your exact pantry inventory.</p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <h3 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60">
                  <h4 className="font-bold text-sm text-slate-900">How does Dietly calculate health scores?</h4>
                  <p className="text-xs text-slate-600 mt-1">Health scores are derived from glycemic index, fiber content, sodium levels, and antioxidant density.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60">
                  <h4 className="font-bold text-sm text-slate-900">Can I use Dietly for diabetes management?</h4>
                  <p className="text-xs text-slate-600 mt-1">Yes! Our database features specialized low-glycemic Nigerian recipes designed specifically for blood sugar stabilization.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. CLINICAL RESEARCH & HEALTH GUIDES */}
        {page === 'clinical' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                Clinical Research & Guides
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Evidence-Based Nigerian Nutrition</h2>
              <p className="text-slate-600 leading-relaxed">
                Explore our peer-reviewed guides on how traditional Nigerian ingredients impact metabolic health, insulin sensitivity, and cardiovascular wellness.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Research Whitepaper</span>
                <h3 className="text-xl font-bold text-slate-900">Resistant Starch in Unripe Plantains & Glycemic Control</h3>
                <p className="text-sm text-slate-600">
                  Clinical trials show that green plantains contain high levels of type-2 resistant starch, significantly reducing postprandial blood glucose spikes in Type-2 diabetes patients.
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
                  <span>Read full study</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Cardiovascular Study</span>
                <h3 className="text-xl font-bold text-slate-900">Omega-3 Fatty Acids in Local Titus Fish & Heart Health</h3>
                <p className="text-sm text-slate-600">
                  Regular consumption of locally sourced Mackerel (Titus) provides essential EPA and DHA which reduce systemic inflammation and lower blood pressure.
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
                  <span>Read full study</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. DIETITIAN DIRECTORY */}
        {page === 'dietitians' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                Certified Dietitians & Telehealth
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Book a 1-on-1 Consultation</h2>
              <p className="text-slate-600 leading-relaxed">
                Connect via secure video with Nigeria's top clinical nutritionists for personalized meal planning and chronic disease management.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DIETITIANS.map((det) => (
                <div key={det.id} className="p-6 rounded-3xl border border-slate-200 bg-white shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="text-4xl">{det.image}</div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{det.name}</h3>
                      <p className="text-xs text-emerald-700 font-medium">{det.title}</p>
                    </div>
                    <p className="text-xs text-slate-600 font-semibold">{det.specialty}</p>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                      <span>★ {det.rating}</span>
                      <span className="text-slate-400 font-normal">({det.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <p className="text-xs text-slate-500 font-mono">Next: {det.availableSlot}</p>
                    <button
                      onClick={() => onBookDietitian(det)}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <span>Book Session</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. PRICING */}
        {page === 'pricing' && (
          <div className="space-y-8 text-center max-w-3xl mx-auto">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                Simple & Transparent Pricing
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Invest in Your Long-Term Health</h2>
              <p className="text-slate-600">Choose the plan that fits your health goals and nutritional journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm space-y-6 text-left flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded-full">Basic Plan</span>
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-900">Free</h3>
                    <p className="text-xs text-slate-500 mt-1">Essential pantry & recipe generator</p>
                  </div>
                  <ul className="space-y-3 text-xs text-slate-700 pt-2">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Nigerian pantry ingredient picker</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Curated Nigerian recipe library</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Basic health wellness tracker</li>
                  </ul>
                </div>
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors"
                >
                  Get Started Free
                </button>
              </div>

              <div className="p-8 rounded-3xl border-2 border-emerald-500 bg-emerald-50/30 shadow-xl space-y-6 text-left flex flex-col justify-between relative">
                <span className="absolute -top-3 right-6 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-full">Clinical Pro</span>
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-900">₦7,500 <span className="text-sm font-normal text-slate-500">/ month</span></h3>
                    <p className="text-xs text-slate-500 mt-1">Unlimited AI recipes + 1 Telehealth session/mo</p>
                  </div>
                  <ul className="space-y-3 text-xs text-slate-700 pt-2">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Unlimited Gemini AI custom recipe generation</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 1-on-1 monthly video call with clinical dietitian</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Advanced blood sugar & wellness analytics</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Direct chat with Dr. Nkechi (AI Nutritionist)</li>
                  </ul>
                </div>
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all"
                >
                  Start Pro Trial
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
