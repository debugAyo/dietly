import React, { useState } from 'react';
import {
  CalendarDays,
  Sparkles,
  Loader2,
  Copy,
  Check,
  ShoppingBasket,
  Share2,
} from 'lucide-react';
import { getAccessToken } from '../lib/supabase';

interface DayPlan {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

interface MarketItem {
  item: string;
  quantity: string;
  category: string;
}

interface WeeklyPlannerTabProps {
  healthGoal: string;
  dietaryPreference?: string;
  ingredients: string[];
  servings: number;
  isDark?: boolean;
}

export const WeeklyPlannerTab: React.FC<WeeklyPlannerTabProps> = ({
  healthGoal,
  dietaryPreference = 'None',
  ingredients,
  servings,
  isDark = false,
}) => {
  const [days, setDays] = useState<DayPlan[]>([]);
  const [marketList, setMarketList] = useState<MarketItem[]>([]);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const cardClass = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const subtleClass = isDark
    ? 'bg-slate-800/70 border-slate-700'
    : 'bg-slate-50 border-slate-200/80';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

  const handleGenerate = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = await getAccessToken();
      const res = await fetch('/api/gemini/weekly-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ingredients,
          healthGoal,
          dietaryPreference,
          servings,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not generate weekly plan.');
        return;
      }
      setDays(Array.isArray(data.days) ? data.days : []);
      setMarketList(Array.isArray(data.marketList) ? data.marketList : []);
      setCheckedItems({});
    } catch {
      setError('Network error while generating weekly plan.');
    } finally {
      setIsLoading(false);
    }
  };

  const buildListText = () => {
    const header = `🛒 Dietly Weekly Market List (${servings} ${servings === 1 ? 'person' : 'people'} · ${healthGoal})\n`;
    const lines = marketList
      .filter((m) => !checkedItems[m.item])
      .map((m) => `• ${m.item} — ${m.quantity} (${m.category})`);
    return header + lines.join('\n');
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(buildListText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(buildListText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`rounded-3xl border shadow-lg p-6 space-y-6 ${cardClass}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-emerald-500" />
            <span>7-Day Nigerian Meal Planner</span>
          </h2>
          <p className={`text-xs mt-0.5 ${mutedText}`}>
            Auto-builds a weekly plan + market list scaled for {servings}{' '}
            {servings === 1 ? 'person' : 'people'}.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md flex items-center gap-2 disabled:opacity-60"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>{isLoading ? 'Planning Week...' : 'Generate 7-Day Plan'}</span>
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
          {error}
        </p>
      )}

      {days.length === 0 ? (
        <div className={`p-8 rounded-2xl border text-center space-y-2 ${subtleClass}`}>
          <CalendarDays className="w-8 h-8 text-emerald-500 mx-auto opacity-80" />
          <p className="text-sm font-bold">No weekly plan yet</p>
          <p className={`text-xs max-w-md mx-auto ${mutedText}`}>
            Click <strong>Generate 7-Day Plan</strong> to get Monday–Sunday Nigerian meals and a
            one-tap WhatsApp shopping list.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* 7-Day Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {days.map((d) => (
              <div key={d.day} className={`p-4 rounded-2xl border space-y-2 ${subtleClass}`}>
                <h3 className="font-extrabold text-sm text-emerald-600">{d.day}</h3>
                <div className="text-xs space-y-1">
                  <p>
                    <span className="font-bold">Breakfast:</span> {d.breakfast}
                  </p>
                  <p>
                    <span className="font-bold">Lunch:</span> {d.lunch}
                  </p>
                  <p>
                    <span className="font-bold">Dinner:</span> {d.dinner}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Market List */}
          <div className={`p-5 rounded-2xl border space-y-4 ${subtleClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <ShoppingBasket className="w-4 h-4 text-emerald-600" />
                <span>Market Shopping List ({marketList.length} items)</span>
              </h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-xl bg-white text-slate-800 border border-slate-200 hover:border-emerald-500 text-xs font-bold flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {marketList.map((m) => {
                const checked = Boolean(checkedItems[m.item]);
                return (
                  <label
                    key={`${m.item}-${m.quantity}`}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-xs cursor-pointer transition-all ${
                      checked
                        ? 'opacity-50 line-through border-slate-300'
                        : isDark
                        ? 'bg-slate-900 border-slate-700'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setCheckedItems((prev) => ({ ...prev, [m.item]: !prev[m.item] }))
                      }
                      className="accent-emerald-600"
                    />
                    <span className="font-semibold flex-1">{m.item}</span>
                    <span className={`font-mono text-[11px] ${mutedText}`}>{m.quantity}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
