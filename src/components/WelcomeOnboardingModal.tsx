import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Leaf,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  HeartPulse,
  UtensilsCrossed,
  ShieldCheck,
  Check,
  Loader2,
  X,
} from 'lucide-react';

interface WelcomeOnboardingModalProps {
  isOpen: boolean;
  firstName: string;
  initialGoal?: string;
  initialPantry?: string[];
  initialPreference?: string;
  onComplete: (data: {
    healthGoal: string;
    inventory: string[];
    dietaryPreference: string;
  }) => Promise<void> | void;
  onSkip?: () => void;
}

const GOALS = [
  { id: 'diabetes', label: 'Blood Sugar / Diabetes', desc: 'Low-glycemic Nigerian swaps & steady energy' },
  { id: 'weight', label: 'Weight Management', desc: 'High-fiber, filling local meals without starving' },
  { id: 'heart', label: 'Heart Health & BP', desc: 'Low-sodium soups & potassium-rich staples' },
  { id: 'wellness', label: 'General Wellness', desc: 'Balanced everyday meals for you & your family' },
];

const PANTRY_OPTIONS = [
  'Ofada Rice',
  'Titus Fish',
  'Ugu (Fluted Pumpkin)',
  'Brown Beans',
  'Unripe Plantain',
  'Yam',
  'Palm Oil',
  'Crayfish',
  'Scent Leaf',
  'Efo Tete (Spinach)',
  'Smoked Catfish',
  'Garden Eggs',
  'Bitter Leaf',
  'Ginger & Garlic',
  'Egusi',
  'Stockfish',
];

const PREFERENCES = [
  'None',
  'Low Sodium',
  'High Protein',
  'No Shellfish',
  'Vegetarian',
  'Gluten-Free',
];

const TOTAL_CARDS = 5;

export const WelcomeOnboardingModal: React.FC<WelcomeOnboardingModalProps> = ({
  isOpen,
  firstName,
  initialGoal = 'diabetes',
  initialPantry = ['Ofada Rice', 'Titus Fish', 'Ugu (Fluted Pumpkin)'],
  initialPreference = 'None',
  onComplete,
  onSkip,
}) => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [healthGoal, setHealthGoal] = useState(initialGoal);
  const [inventory, setInventory] = useState<string[]>(initialPantry);
  const [dietaryPreference, setDietaryPreference] = useState(initialPreference);
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const toggleIngredient = (item: string) => {
    setInventory((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleFinish = async () => {
    setIsSaving(true);
    try {
      await onComplete({
        healthGoal,
        inventory: inventory.length > 0 ? inventory : ['Ofada Rice', 'Titus Fish'],
        dietaryPreference,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const cardVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      rotateY: dir > 0 ? 10 : -10,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      rotateY: dir > 0 ? -10 : 10,
      scale: 0.96,
    }),
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-emerald-900/10 overflow-hidden"
        style={{ perspective: 1000 }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="flex items-center gap-2">
            {Array.from({ length: TOTAL_CARDS }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to card ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === step ? 'w-8 bg-emerald-600' : idx < step ? 'w-2 bg-emerald-300' : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 flex items-center gap-1"
            >
              <span>Skip</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Rolling card content */}
        <div className="relative min-h-[370px] px-6 sm:px-8 py-4 flex items-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="w-full"
            >
              {step === 0 && (
                <div className="text-center space-y-5 py-4">
                  <motion.div
                    initial={{ scale: 0.6, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-16 h-16 mx-auto rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30"
                  >
                    <Leaf className="w-8 h-8" />
                  </motion.div>
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      Welcome to Dietly
                    </span>
                    <h2 className="text-3xl font-extrabold text-slate-900">
                      Hello, {firstName}!
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Dietly turns the Nigerian ingredients already in your kitchen into healthy,
                      goal-matched meals—using real local units like <strong>Derica</strong>,{' '}
                      <strong>Mudu</strong>, and cooking spoons, backed by Dr. Nkechi AI.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                      <HeartPulse className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
                      <p className="font-semibold text-slate-800">Goal Matched</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                      <UtensilsCrossed className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
                      <p className="font-semibold text-slate-800">Local Pantry</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                      <Sparkles className="w-5 h-5 text-emerald-600 mx-auto mb-1.5" />
                      <p className="font-semibold text-slate-800">Dr. Nkechi AI</p>
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Step 1 of 3
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      What’s your main health goal?
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      We’ll tailor your Nigerian meal plans and nutrition advice around this.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {GOALS.map((g) => {
                      const active = healthGoal === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setHealthGoal(g.id)}
                          className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                            active
                              ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/20'
                              : 'border-slate-200 hover:border-emerald-300'
                          }`}
                        >
                          <div>
                            <p className="font-bold text-sm text-slate-900">{g.label}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{g.desc}</p>
                          </div>
                          {active && (
                            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Step 2 of 3
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      What’s in your kitchen?
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Select the Nigerian ingredients you have or buy often ({inventory.length} selected).
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-[230px] overflow-y-auto pr-1">
                    {PANTRY_OPTIONS.map((item) => {
                      const active = inventory.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleIngredient(item)}
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                            active
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Step 3 of 3
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      Any dietary preference?
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Pick one so our AI recipes always match your lifestyle.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {PREFERENCES.map((pref) => {
                      const active = dietaryPreference === pref;
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setDietaryPreference(pref)}
                          className={`p-3.5 rounded-2xl border text-sm font-semibold transition-all text-left flex items-center justify-between ${
                            active
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600/20'
                              : 'border-slate-200 text-slate-700 hover:border-emerald-300'
                          }`}
                        >
                          <span>{pref}</span>
                          {active && <Check className="w-4 h-4 text-emerald-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center space-y-5 py-4">
                  <motion.div
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 16 }}
                    className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center"
                  >
                    <ShieldCheck className="w-8 h-8" />
                  </motion.div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-extrabold text-slate-900">
                      You’re all set, {firstName}!
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Your personalized dashboard and <strong>Dr. Nkechi AI Nutritionist</strong>{' '}
                      chat are ready. You can update your profile, picture, and pantry anytime.
                    </p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-left space-y-1.5 max-w-sm mx-auto">
                    <p><span className="font-semibold text-slate-700">Goal:</span> {GOALS.find((g) => g.id === healthGoal)?.label}</p>
                    <p><span className="font-semibold text-slate-700">Pantry:</span> {inventory.slice(0, 4).join(', ')}{inventory.length > 4 ? ` +${inventory.length - 4} more` : ''}</p>
                    <p><span className="font-semibold text-slate-700">Preference:</span> {dietaryPreference}</p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer nav */}
        <div className="px-6 sm:px-8 pb-6 pt-2 flex items-center justify-between border-t border-slate-100">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, step - 1))}
            disabled={step === 0 || isSaving}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors flex items-center gap-1.5 disabled:opacity-30"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {step < TOTAL_CARDS - 1 ? (
            <button
              type="button"
              onClick={() => goTo(step + 1)}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
            >
              <span>{step === 0 ? 'Let’s Get Started' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={isSaving}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-60"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <span>Launch My Dashboard</span>
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
