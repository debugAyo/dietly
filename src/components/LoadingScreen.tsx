import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Sparkles, ArrowRight, History, HeartPulse } from 'lucide-react';

interface LoadingScreenProps {
  userName?: string;
  durationMs?: number;
  onDone?: () => void;
}

const STORY_CARDS = [
  {
    category: 'Why Diet Matters',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: HeartPulse,
    text: 'Swapping polished white rice for unpolished Ofada brown rice keeps blood sugar steadier for hours.',
  },
  {
    category: 'Food History',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: History,
    text: 'Named after a town in Ogun State, Ofada rice has been prized in Southwestern Nigeria for generations for its nutty aroma and fiber-rich hull.',
  },
  {
    category: 'How Dietly Helps',
    color: 'bg-teal-50 text-teal-800 border-teal-200',
    icon: Sparkles,
    text: 'Dietly turns the exact Nigerian ingredients in your pantry into goal-matched recipes using real Derica, Mudu, and cooking spoon units.',
  },
  {
    category: 'Food History',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: History,
    text: 'For centuries, fermented Iru (locust beans) has enriched West African soups with natural probiotics and deep umami flavor—cutting the need for extra salt.',
  },
  {
    category: 'Why Diet Matters',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: HeartPulse,
    text: 'Ugu leaves, garden eggs, and scent leaf deliver natural iron, potassium, and antioxidants that support immunity and healthy blood pressure.',
  },
  {
    category: 'How Dietly Helps',
    color: 'bg-teal-50 text-teal-800 border-teal-200',
    icon: Sparkles,
    text: 'Ask Dr. Nkechi AI anytime in English, Nigerian Pidgin, Yoruba, Igbo, or Hausa—and build a 7-day WhatsApp market list in one tap.',
  },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  userName,
  durationMs = 4500,
  onDone,
}) => {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * STORY_CARDS.length));

  useEffect(() => {
    const rotate = setInterval(() => {
      setIndex((prev) => (prev + 1) % STORY_CARDS.length);
    }, 2800);
    return () => clearInterval(rotate);
  }, []);

  useEffect(() => {
    if (!onDone) return;
    const doneTimer = setTimeout(onDone, durationMs);
    return () => clearTimeout(doneTimer);
  }, [durationMs, onDone]);

  const card = STORY_CARDS[index];
  const Icon = card.icon;

  return (
    <div
      className="fixed inset-0 z-[70] bg-gradient-to-br from-[#f4fbf8] via-[#fcfdfd] to-[#ecfdf5] flex flex-col items-center justify-center p-6 text-center select-none"
      onClick={() => setIndex((prev) => (prev + 1) % STORY_CARDS.length)}
      role="status"
      aria-live="polite"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [0, 3, -3, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-600/30 mb-5"
      >
        <Leaf className="w-8 h-8" />
      </motion.div>

      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
        {userName ? (
          <>
            Welcome, <span className="text-emerald-600">{userName}</span>!
          </>
        ) : (
          <>
            Diet<span className="text-emerald-600">ly</span>
          </>
        )}
      </h1>
      <p className="text-xs text-slate-500 mt-1 mb-6">
        Preparing your personalized Nigerian nutrition dashboard...
      </p>

      {/* Interactive rotating card */}
      <div className="w-full max-w-md min-h-[140px] bg-white rounded-3xl border border-emerald-200/80 shadow-xl shadow-emerald-900/5 p-6 cursor-pointer hover:border-emerald-400 transition-colors flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${card.color}`}
            >
              <Icon className="w-3.5 h-3.5" />
              {card.category}
            </span>
            <p className="text-sm text-slate-700 leading-relaxed font-medium">{card.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Smooth fill progress bar */}
      <div className="w-56 h-1.5 bg-emerald-100 rounded-full overflow-hidden mt-6">
        <motion.div
          className="h-full bg-emerald-600 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: durationMs / 1000, ease: 'linear' }}
        />
      </div>

      <div className="flex items-center gap-1.5 mt-4">
        {STORY_CARDS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-6 bg-emerald-600' : 'w-1.5 bg-emerald-200'
            }`}
          />
        ))}
      </div>

      <p className="text-[11px] text-slate-400 mt-2">Tap card for next fact</p>

      {onDone && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDone();
          }}
          className="mt-5 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-700 hover:text-emerald-700 shadow-sm inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Enter Dashboard now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
