import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Leaf,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Scale,
  HeartPulse,
  BookOpen,
  ChevronDown,
  Code2,
  Stethoscope,
  Palette,
  Compass,
  Users,
} from 'lucide-react';
import { ViewState } from '../types';

interface InfoPagesProps {
  view: ViewState;
  onNavigate: (view: ViewState) => void;
}

const ABOUT_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Clinical-Grade Standards',
    summary: 'Every recipe ratio aligns with certified endocrinologists and Nigerian dietitians.',
    detail:
      'We evaluate glycemic load, sodium-to-potassium balance, and healthy fat ratios so local Nigerian meals actively support diabetes, hypertension, and weight goals.',
  },
  {
    icon: Sparkles,
    title: 'Traditional Measurements',
    summary: 'Cook naturally with Derica, Mudu, milk cups, and cooking spoons.',
    detail:
      'No confusing kitchen scales required. Our AI automatically scales every ingredient in familiar Nigerian market units for 1 to 10+ people.',
  },
  {
    icon: HeartPulse,
    title: 'Pantry-First Personalization',
    summary: 'Build nutritious meals from the food already sitting in your kitchen.',
    detail:
      'Simply tap what you have—Ofada rice, Titus fish, Ugu, beans, plantain—and Dietly generates goal-matched meals with zero wasted groceries.',
  },
  {
    icon: BookOpen,
    title: 'Culturally Rooted AI',
    summary: 'Meet Dr. Nkechi—built specifically around West African foods and herbs.',
    detail:
      'Ask practical questions about scent leaf, bitter leaf, tiger nut, Iru, and meal timing inside a secure, login-protected chat.',
  },
];

const TEAM_MEMBERS = [
  {
    name: 'Omachono Noah',
    initials: 'ON',
    role: 'Product Lead',
    category: 'Product',
    subtitle: 'Product Strategy & Dietary Workflows',
    color: 'from-emerald-500 to-teal-600',
    badge: 'bg-emerald-100 text-emerald-900',
    icon: Compass,
    bio: 'Leading product vision, user journey mapping, and feature roadmap execution for personalized Nigerian nutrition.',
    focus: ['Product Roadmap', 'User Research', 'Nutrition Flows'],
  },
  {
    name: 'Olajide Ayomide',
    initials: 'OA',
    role: 'Tech Lead',
    category: 'Engineering',
    subtitle: 'Software Development Lead',
    color: 'from-teal-500 to-cyan-600',
    badge: 'bg-teal-100 text-teal-900',
    icon: Code2,
    bio: 'Leading full-stack engineering, Gemini AI integration, Supabase RBAC security, and cloud architecture.',
    focus: ['Full-Stack Architecture', 'Gemini AI', 'Supabase & Vercel'],
  },
  {
    name: 'Product & Design',
    initials: 'PD',
    role: 'UX Studio',
    category: 'Design',
    subtitle: 'UI/UX & Native Dietary Workflow',
    color: 'from-sky-500 to-emerald-500',
    badge: 'bg-sky-100 text-sky-900',
    icon: Palette,
    bio: 'Crafting accessible, interactive interfaces tailored for effortless pantry management and animated recipe discovery.',
    focus: ['Design Systems', 'Motion & Micro-UX', 'Accessibility'],
  },
  {
    name: 'Clinical Advisors',
    initials: 'CA',
    role: 'Medical',
    category: 'Medical',
    subtitle: 'Nigerian Dietetics & Medical Reviewers',
    color: 'from-amber-500 to-orange-500',
    badge: 'bg-amber-100 text-amber-900',
    icon: Stethoscope,
    bio: 'Ensuring every nutritional guideline, herbal note, and glycemic estimate meets high clinical standards.',
    focus: ['Glycemic Control', 'Hypertension', 'Local Superfoods'],
  },
];

const GI_DATA = [
  { name: 'Brown Beans (Ewa)', gi: 30, level: 'Low', note: 'Slow fiber-rich digestion, ideal for blood sugar.' },
  { name: 'Unripe Plantain', gi: 45, level: 'Low', note: 'Resistant starch keeps glucose steady for hours.' },
  { name: 'Ofada Brown Rice', gi: 50, level: 'Low', note: 'Unpolished hull slows carb absorption vs white rice.' },
  { name: 'Puna Yam (Boiled)', gi: 62, level: 'Medium', note: 'Pair with Ugu & fish to lower overall meal spike.' },
  { name: 'Polished White Rice', gi: 73, level: 'High', note: 'Fast sugar spike—swap or pair with extra greens.' },
  { name: 'White Bread', gi: 75, level: 'High', note: 'Refined flour; best limited for metabolic goals.' },
];

const SUPERFOOD_GUIDES = [
  {
    name: 'Ugu (Fluted Pumpkin Leaves)',
    tag: 'Blood & Immunity',
    summary: 'Abundant in iron, folate, magnesium, and plant antioxidants.',
    tip: 'Stir into soups during the last 3–5 minutes to preserve heat-sensitive vitamins.',
  },
  {
    name: 'Garden Egg (Igba / Anara)',
    tag: 'Heart & BP',
    summary: 'Exceptional potassium-to-sodium ratio supporting healthy blood pressure.',
    tip: 'Slice into yam pottage or serve raw with peanut/groundnut paste for a smart snack.',
  },
  {
    name: 'Iru (Fermented Locust Beans)',
    tag: 'Gut Health',
    summary: 'Natural fermented probiotic rich in plant protein and deep umami flavor.',
    tip: 'Use Iru to replace excess bouillon cubes and slash sodium naturally.',
  },
  {
    name: 'Scent Leaf (Nchanwu / Efirin)',
    tag: 'Digestion & BP',
    summary: 'Aromatic Nigerian herb packed with eugenol, potassium, and polyphenols.',
    tip: 'Steep a fresh handful in hot water for a calming evening herbal tea.',
  },
];

const UNIT_CONVERSIONS: Record<string, { label: string; unit: string; factor: number; servingsPer: number }> = {
  derica: { label: 'Derica (dry rice / beans)', unit: 'kg', factor: 1.2, servingsPer: 6 },
  mudu: { label: 'Mudu (dry grains)', unit: 'kg', factor: 3.5, servingsPer: 16 },
  milk_cup: { label: 'Milk Cup (Titus cup)', unit: 'g', factor: 250, servingsPer: 2 },
  spoon: { label: 'Cooking Spoon (palm oil)', unit: 'ml', factor: 15, servingsPer: 1 },
};

export const InfoPages: React.FC<InfoPagesProps> = ({ view, onNavigate }) => {
  const [activePillar, setActivePillar] = useState(0);
  const [teamFilter, setTeamFilter] = useState<'All' | 'Product' | 'Engineering' | 'Design' | 'Medical'>('All');
  const [giFilter, setGiFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
  const [unitKey, setUnitKey] = useState<string>('derica');
  const [unitQty, setUnitQty] = useState<number>(1);
  const [openGuide, setOpenGuide] = useState<string>(SUPERFOOD_GUIDES[0].name);

  const filteredTeam =
    teamFilter === 'All' ? TEAM_MEMBERS : TEAM_MEMBERS.filter((m) => m.category === teamFilter);
  const filteredGi = giFilter === 'All' ? GI_DATA : GI_DATA.filter((g) => g.level === giFilter);
  const activeUnit = UNIT_CONVERSIONS[unitKey];

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col justify-between overflow-x-hidden">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-slate-900 group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5" />
            </div>
            <span>
              Diet<span className="text-emerald-600">ly</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button onClick={() => onNavigate('landing')} className="hover:text-emerald-700 transition-colors">
              Home
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`transition-colors ${view === 'about' ? 'text-emerald-700 font-bold' : 'hover:text-emerald-700'}`}
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate('team')}
              className={`transition-colors ${view === 'team' ? 'text-emerald-700 font-bold' : 'hover:text-emerald-700'}`}
            >
              The Team
            </button>
            <button
              onClick={() => onNavigate('clinical')}
              className={`transition-colors ${view === 'clinical' ? 'text-emerald-700 font-bold' : 'hover:text-emerald-700'}`}
            >
              Clinical Guides
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('login')}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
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

      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full space-y-10">
        <div>
          <button
            onClick={() => onNavigate('landing')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* 1. ABOUT US */}
        {view === 'about' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            <div className="rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white p-8 sm:p-12 shadow-xl space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur rounded-full text-xs font-bold uppercase tracking-wider">
                <Leaf className="w-3.5 h-3.5" /> About Dietly
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
                Bridging Indigenous Nigerian Nutrition with AI
              </h1>
              <p className="text-sm sm:text-base text-emerald-50 max-w-2xl leading-relaxed">
                Generic Western calorie trackers fail African diets. Dietly celebrates staples like
                Ofada rice, Ugu, Egusi, and garden egg—pairing cultural authenticity with
                clinical-grade health guidance.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {[
                  { num: '100%', label: 'Nigerian Kitchen First' },
                  { num: '50+', label: 'Local Superfoods' },
                  { num: '3 Roles', label: 'Member · Dietitian · Admin' },
                  { num: '24/7', label: 'Dr. Nkechi AI Support' },
                ].map((s) => (
                  <div key={s.label} className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/15">
                    <p className="text-2xl font-extrabold font-mono">{s.num}</p>
                    <p className="text-[11px] text-emerald-100 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ABOUT_PILLARS.map((p, idx) => {
                const Icon = p.icon;
                const active = activePillar === idx;
                return (
                  <motion.button
                    key={p.title}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    whileHover={{ y: -4 }}
                    className={`text-left p-7 rounded-3xl border transition-all space-y-3 ${
                      active
                        ? 'bg-white border-emerald-500 shadow-xl shadow-emerald-600/10 ring-2 ring-emerald-500/15'
                        : 'bg-white border-slate-200 hover:border-emerald-300 shadow-sm'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                        active ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{p.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.summary}</p>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl leading-relaxed"
                        >
                          {p.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 2. THE TEAM */}
        {view === 'team' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                  <Users className="w-3.5 h-3.5" /> Who We Are
                </span>
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
                  Meet the Dietly Team
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Engineers, product thinkers, designers, and clinical advisors building modern
                  African nutrition technology.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['All', 'Product', 'Engineering', 'Design', 'Medical'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setTeamFilter(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                      teamFilter === cat
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredTeam.map((m) => {
                  const Icon = m.icon;
                  return (
                    <motion.div
                      key={m.name}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      whileHover={{ y: -5 }}
                      className="p-7 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all space-y-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.color} text-white font-extrabold text-lg flex items-center justify-center shadow-md`}
                          >
                            {m.initials}
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-slate-900">{m.name}</h3>
                            <p className="text-xs font-semibold text-emerald-700">{m.subtitle}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${m.badge}`}>
                          <Icon className="w-3 h-3" />
                          {m.role}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">{m.bio}</p>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                        {m.focus.map((f) => (
                          <span
                            key={f}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-600"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* 3. CLINICAL GUIDES */}
        {view === 'clinical' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                <BookOpen className="w-3.5 h-3.5" /> Interactive Clinical Education
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Clinical Guides & Market Tools
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Explore glycemic index rankings, convert Nigerian market measurements live, and
                discover healing superfoods.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive GI Chart */}
              <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Glycemic Index Explorer</h2>
                    <p className="text-xs text-slate-500">Lower GI = steadier blood sugar response</p>
                  </div>
                  <div className="flex gap-1.5">
                    {(['All', 'Low', 'Medium', 'High'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setGiFilter(lvl)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                          giFilter === lvl
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredGi.map((item) => {
                    const barColor =
                      item.level === 'Low'
                        ? 'bg-emerald-500'
                        : item.level === 'Medium'
                        ? 'bg-amber-500'
                        : 'bg-rose-500';
                    return (
                      <div key={item.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-800">{item.name}</span>
                          <span className="font-mono font-bold text-slate-600">
                            GI ~{item.gi} · {item.level}
                          </span>
                        </div>
                        <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, (item.gi / 85) * 100)}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className={`h-full rounded-full ${barColor}`}
                          />
                        </div>
                        <p className="text-[11px] text-slate-500">{item.note}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Market Metrics Converter */}
              <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950 text-white shadow-xl space-y-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Market Metrics Converter</h2>
                    <p className="text-xs text-slate-300">Convert Nigerian kitchen units live</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-emerald-200 uppercase tracking-wider mb-1">
                      Measurement Unit
                    </label>
                    <select
                      value={unitKey}
                      onChange={(e) => setUnitKey(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white focus:outline-none"
                    >
                      {Object.entries(UNIT_CONVERSIONS).map(([k, v]) => (
                        <option key={k} value={k} className="text-slate-900">
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-semibold text-emerald-200 mb-1">
                      <span>Quantity</span>
                      <span className="font-mono">{unitQty}</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={10}
                      step={0.5}
                      value={unitQty}
                      onChange={(e) => setUnitQty(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 border border-white/15 grid grid-cols-2 gap-3 text-center">
                  <div>
                    <p className="text-[11px] text-emerald-200">Approx Weight / Vol</p>
                    <p className="text-2xl font-extrabold font-mono mt-0.5">
                      {(unitQty * activeUnit.factor).toFixed(activeUnit.unit === 'kg' ? 1 : 0)}{' '}
                      {activeUnit.unit}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-emerald-200">Est. Servings</p>
                    <p className="text-2xl font-extrabold font-mono mt-0.5 text-emerald-300">
                      ~{Math.round(unitQty * activeUnit.servingsPer)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Expandable Superfood Accordion */}
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-slate-900">Superfood Field Notes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SUPERFOOD_GUIDES.map((sf) => {
                  const isOpen = openGuide === sf.name;
                  return (
                    <div
                      key={sf.name}
                      className={`rounded-2xl border bg-white transition-all ${
                        isOpen ? 'border-emerald-500 shadow-md' : 'border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenGuide(isOpen ? '' : sf.name)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            {sf.tag}
                          </span>
                          <h3 className="font-bold text-sm text-slate-900 mt-1">{sf.name}</h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform ${
                            isOpen ? 'rotate-180 text-emerald-600' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="px-5 pb-4 text-xs text-slate-600 space-y-2 leading-relaxed"
                          >
                            <p>{sf.summary}</p>
                            <p className="p-2.5 rounded-xl bg-emerald-50 text-emerald-900 font-medium">
                              💡 Kitchen tip: {sf.tip}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Shared CTA */}
        <div className="rounded-3xl bg-slate-900 text-white p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold">Ready for personalized Nigerian meals?</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Sign in to unlock live Gemini recipes and Dr. Nkechi AI chat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="shrink-0 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <span>Log in / Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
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
