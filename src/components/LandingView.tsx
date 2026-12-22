import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Leaf,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Utensils,
  Sun,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ViewState } from '../types';

interface LandingViewProps {
  onStart: () => void;
  onLogin: () => void;
  onNavigate: (view: ViewState) => void;
}

const HERO_MEALS = [
  {
    tag: 'Blood Sugar Friendly',
    meta: '320 kcal · 98% Health',
    title: 'Ugu Soup with Brown Rice',
    desc: 'Rich in iron, potassium, and slow-release complex carbohydrates.',
    ingredients: ['Ugu leaves', 'Garden egg', 'Titus Fish'],
    benefitTitle: 'Good for blood sugar & immunity',
    benefitDesc: 'High dietary fiber and omega-3 fatty acids stabilize postprandial glucose levels.',
    boostTitle: '+ Ginger & garlic',
    boostSub: 'Immune boost formula',
  },
  {
    tag: 'Weight Management',
    meta: '390 kcal · 95% Health',
    title: 'Unripe Plantain Porridge',
    desc: 'Resistant starch simmered with smoked catfish and tender Efo Tete.',
    ingredients: ['Unripe plantain', 'Efo Tete', 'Smoked catfish'],
    benefitTitle: 'Long-lasting satiety & gut health',
    benefitDesc: 'Feeds beneficial gut flora and keeps you fuller for hours without sugar spikes.',
    boostTitle: '+ Scent leaf',
    boostSub: 'Digestive herbal lift',
  },
  {
    tag: 'Heart Health & BP',
    meta: '410 kcal · 96% Health',
    title: 'Garden Egg & Yam Pottage',
    desc: 'Potassium-rich Asaro cooked low-sodium with lean stockfish.',
    ingredients: ['Garden egg', 'Puna yam', 'Stockfish'],
    benefitTitle: 'Supports healthy blood pressure',
    benefitDesc: 'High potassium-to-sodium ratio helps relax arterial walls naturally.',
    boostTitle: '+ Unrefined palm oil',
    boostSub: 'Controlled 2 spoons',
  },
  {
    tag: 'Protein Powerhouse',
    meta: '420 kcal · 92% Health',
    title: 'Heart-Healthy Ewa Riro',
    desc: 'Brown beans porridge with aromatic crayfish and baked ripe plantain.',
    ingredients: ['Brown beans', 'Crayfish', 'Baked plantain'],
    benefitTitle: 'Clean plant protein & fiber',
    benefitDesc: 'Builds lean strength while lowering LDL cholesterol over time.',
    boostTitle: '+ Fresh Atarodo',
    boostSub: 'Metabolic vitamin C',
  },
];

const SUPERFOODS = [
  { name: 'Ugu Leaves', category: 'Leafy Green', benefit: 'High in iron & chlorophyll for blood health and daily immunity.' },
  { name: 'Ofada Brown Rice', category: 'Whole Grain', benefit: 'Low-glycemic unpolished grain that prevents post-meal sugar spikes.' },
  { name: 'Scent Leaf (Nchanwu)', category: 'Medicinal Herb', benefit: 'Rich in antioxidants supporting digestion & healthy blood pressure.' },
  { name: 'Titus Fish', category: 'Omega-3 Protein', benefit: 'Packed with EPA/DHA fatty acids for heart & vascular health.' },
  { name: 'Unripe Plantain', category: 'Resistant Starch', benefit: 'Steady energy release that keeps you full and supports weight goals.' },
  { name: 'Garden Egg', category: 'Fiber Veggie', benefit: 'Potassium-rich staple supporting natural blood pressure balance.' },
  { name: 'Bitter Leaf', category: 'Traditional Herb', benefit: 'Classic Nigerian herb aiding glucose control and gentle detox.' },
  { name: 'Tiger Nut', category: 'Prebiotic', benefit: 'Prebiotic fiber & heart-healthy fats for lasting gut wellness.' },
  { name: 'Ginger & Garlic', category: 'Spice Duo', benefit: 'Anti-inflammatory pair boosting everyday immune defense.' },
  { name: 'Crayfish', category: 'Lean Mineral', benefit: 'Concentrated calcium & clean protein for nourishing local soups.' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: ShieldCheck,
    title: 'Share your health goal',
    desc: 'Tell us if you manage diabetes, blood pressure, weight, or want everyday wellness.',
    detail: 'Clinically aligned low-glycemic, heart-smart Nigerian swaps.',
  },
  {
    step: '02',
    icon: Utensils,
    title: 'Pick your kitchen pantry',
    desc: 'Tap ingredients you already have—beans, plantain, ugu, fish, yam, or ofada rice.',
    detail: 'Real local units like Derica, Mudu, milk cups & cooking spoons.',
  },
  {
    step: '03',
    icon: Sun,
    title: 'Cook & chat with Dr. Nkechi',
    desc: 'Generate live AI Nigerian recipes and ask nutrition questions after signing in.',
    detail: 'Save favorite meals and track your personal health profile online.',
  },
];

export const LandingView: React.FC<LandingViewProps> = ({ onStart, onLogin, onNavigate }) => {
  const [mealIndex, setMealIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedFood, setSelectedFood] = useState(SUPERFOODS[0]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setMealIndex((prev) => (prev + 1) % HERO_MEALS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const shiftMeal = (delta: number) => {
    setDirection(delta);
    setMealIndex((prev) => (prev + delta + HERO_MEALS.length) % HERO_MEALS.length);
  };

  const meal = HERO_MEALS[mealIndex];

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Leaf className="w-5 h-5" />
            </div>
            <span>
              Diet<span className="text-emerald-600">ly</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button onClick={() => onNavigate('about')} className="hover:text-emerald-700 transition-colors">
              About Us
            </button>
            <button onClick={() => onNavigate('team')} className="hover:text-emerald-700 transition-colors">
              The Team
            </button>
            <button onClick={() => onNavigate('clinical')} className="hover:text-emerald-700 transition-colors">
              Clinical Guides
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onLogin}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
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
      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Food as medicine</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
              Eat well.
            </h1>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-emerald-600">
              Stay healthy.
            </h1>
          </div>

          <p className="text-base lg:text-lg text-slate-600 max-w-xl leading-relaxed">
            Tell us about your health and the food you have. We’ll show you Nigerian meals that help
            your body, using authentic local ingredients and traditional measurements.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
            <button
              onClick={onStart}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-sm lg:text-base shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 group"
            >
              <span>Get started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onLogin}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors text-center sm:text-left"
            >
              Have an account? Log in
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 max-w-lg">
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
        </motion.div>

        {/* Right Column: Auto-rolling + Swipeable 3D Meal Card Carousel */}
        <div
          className="lg:col-span-5 relative"
          style={{ perspective: 1100 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute -inset-3 bg-gradient-to-br from-emerald-500/15 via-teal-400/10 to-transparent rounded-3xl blur-2xl -z-10" />

          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={mealIndex}
                custom={direction}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) shiftMeal(1);
                  else if (info.offset.x > 60) shiftMeal(-1);
                }}
                initial={{ opacity: 0, x: direction > 0 ? 55 : -55, rotateY: direction > 0 ? 10 : -10, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction > 0 ? -55 : 55, rotateY: direction > 0 ? -10 : 10, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 270, damping: 25 }}
                whileHover={{ y: -3 }}
                className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-900/8 border border-slate-200/80 space-y-5 cursor-grab active:cursor-grabbing select-none"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
                    {meal.tag}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 font-mono">{meal.meta}</span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{meal.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{meal.desc}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
                  {meal.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-slate-100 rounded-lg font-medium hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                    >
                      {ing}
                    </span>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100 space-y-1">
                  <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{meal.benefitTitle}</span>
                  </div>
                  <p className="text-xs text-emerald-700 leading-relaxed">{meal.benefitDesc}</p>
                </div>

                <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-bold">{meal.boostTitle}</span>
                  <span className="text-slate-400">· {meal.boostSub}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Flush-aligned Carousel Controls */}
          <div className="flex items-center justify-between mt-4 px-1">
            <div className="flex items-center gap-1.5">
              {HERO_MEALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show meal card ${i + 1}`}
                  onClick={() => {
                    setDirection(i > mealIndex ? 1 : -1);
                    setMealIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === mealIndex ? 'w-7 bg-emerald-600' : 'w-2 bg-slate-300 hover:bg-emerald-400'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => shiftMeal(-1)}
                aria-label="Previous meal card"
                className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-emerald-500 hover:text-emerald-600 flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => shiftMeal(1)}
                aria-label="Next meal card"
                className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-emerald-500 hover:text-emerald-600 flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Rolling Nigerian Superfood Showcase (Centered Header + Edge Fades + Spotlight Card) */}
      <section className="border-y border-emerald-900/10 bg-[#f6fbf9] py-12 space-y-6">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3 h-3" />
            Nigerian Superfoods
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Real Local Ingredients, Backed by Science
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Hover to pause · Tap any ingredient to see how it supports your health.
          </p>
        </div>

        {/* Smooth CSS Marquee with Soft Left/Right Fade Masks */}
        <div className="relative overflow-hidden dietly-marquee-wrap py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#f6fbf9] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#f6fbf9] to-transparent z-10" />

          <div className="dietly-marquee-track">
            {[...SUPERFOODS, ...SUPERFOODS].map((food, idx) => {
              const active = selectedFood.name === food.name;
              const waveY = Math.round(Math.sin(idx * 0.9) * 18);
              const waveRot = Number((Math.cos(idx * 0.9) * 3.5).toFixed(1));
              return (
                <button
                  key={`${food.name}-${idx}`}
                  type="button"
                  onClick={() => setSelectedFood(food)}
                  style={{
                    transform: `translateY(${waveY}px) rotate(${waveRot}deg)`,
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border whitespace-nowrap transition-all hover:!scale-110 ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/25'
                      : 'bg-white text-slate-700 border-emerald-200/80 shadow-sm hover:border-emerald-500 hover:text-emerald-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      active ? 'bg-emerald-200' : 'bg-emerald-500'
                    }`}
                  />
                  <span>{food.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered Animated Superfood Spotlight Card */}
        <div className="max-w-2xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFood.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-emerald-200/70 shadow-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sm text-slate-900">{selectedFood.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
                    {selectedFood.category}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{selectedFood.benefit}</p>
              </div>
              <button
                type="button"
                onClick={onStart}
                className="shrink-0 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Use in my plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Balanced Interactive How Dietly Works Cards */}
      <section className="bg-slate-50/70 py-14 px-6 flex-1">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              How Dietly Works
            </h2>
            <p className="text-slate-600 text-sm">
              Three simple, interactive steps built around traditional Nigerian food.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeStep === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  whileHover={{ y: -5 }}
                  className={`h-full text-left p-6 sm:p-7 rounded-3xl border transition-all flex flex-col justify-between gap-5 ${
                    isActive
                      ? 'bg-white border-emerald-500 shadow-xl shadow-emerald-600/10 ring-2 ring-emerald-500/15'
                      : 'bg-white border-slate-200/90 shadow-sm hover:border-emerald-300'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                          isActive ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                          isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <p className={`text-xs font-semibold pt-3 border-t border-slate-100 ${isActive ? 'text-emerald-700' : 'text-slate-400'}`}>
                    {item.detail}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white py-5 px-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Dietly · Personalized Nigerian Clinical Nutrition
      </footer>
    </div>
  );
};
