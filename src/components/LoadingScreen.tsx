import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Sparkles } from 'lucide-react';

const DIET_FACTS = [
  {
    tag: 'Blood Sugar',
    text: 'Swapping polished white rice for unpolished Ofada brown rice keeps blood sugar steadier for hours.',
  },
  {
    tag: 'Immunity',
    text: 'Ugu leaves are rich in iron, folate, and chlorophyll that help nourish your blood and energy.',
  },
  {
    tag: 'Heart Health',
    text: 'Garden eggs and scent leaf support healthy blood pressure with natural potassium and antioxidants.',
  },
  {
    tag: 'Gut Wellness',
    text: 'Fermented Iru (locust beans) adds natural probiotics and deep flavor so you need far less salt.',
  },
  {
    tag: 'Lasting Energy',
    text: 'Eating balanced Nigerian meals every day prevents afternoon crashes and supports long-term wellness.',
  },
];

export const LoadingScreen: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % DIET_FACTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const fact = DIET_FACTS[index];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#f4fbf8] via-[#fcfdfd] to-[#ecfdf5] flex flex-col items-center justify-center p-6 text-center select-none"
      onClick={() => setIndex((prev) => (prev + 1) % DIET_FACTS.length)}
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

      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
        Diet<span className="text-emerald-600">ly</span>
      </h1>
      <p className="text-xs text-slate-500 mt-1 mb-6">
        Preparing your personalized Nigerian nutrition hub...
      </p>

      {/* Interactive rotating health tip card */}
      <div className="w-full max-w-sm min-h-[112px] bg-white rounded-3xl border border-emerald-200/80 shadow-lg shadow-emerald-900/5 p-5 cursor-pointer hover:border-emerald-400 transition-colors flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-2"
          >
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              Why eat well · {fact.tag}
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {fact.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Animated loading bar */}
      <div className="w-48 h-1.5 bg-emerald-100 rounded-full overflow-hidden mt-6">
        <motion.div
          className="h-full bg-emerald-600 rounded-full"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
        />
      </div>

      <div className="flex items-center gap-1.5 mt-4">
        {DIET_FACTS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-5 bg-emerald-600' : 'w-1.5 bg-emerald-200'
            }`}
          />
        ))}
      </div>
      <p className="text-[10px] text-slate-400 mt-2">Tap anywhere for next tip</p>
    </div>
  );
};
