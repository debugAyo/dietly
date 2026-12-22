import React, { useEffect, useState } from 'react';
import { Activity, Droplets, Scale, HeartPulse, Plus, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface HealthLog {
  id: string;
  log_date: string;
  weight_kg: number | null;
  water_cups: number | null;
  blood_sugar: number | null;
  notes: string | null;
}

interface HealthTrackerTabProps {
  userId?: string;
  isDark?: boolean;
}

type MetricKey = 'weight_kg' | 'water_cups' | 'blood_sugar';

const METRICS: { key: MetricKey; label: string; unit: string; color: string; icon: any }[] = [
  { key: 'weight_kg', label: 'Weight', unit: 'kg', color: '#059669', icon: Scale },
  { key: 'water_cups', label: 'Water', unit: 'cups', color: '#0284c7', icon: Droplets },
  { key: 'blood_sugar', label: 'Blood Sugar', unit: 'mg/dL', color: '#d97706', icon: HeartPulse },
];

export const HealthTrackerTab: React.FC<HealthTrackerTabProps> = ({ userId, isDark = false }) => {
  const [logs, setLogs] = useState<HealthLog[]>([]);
  const [metric, setMetric] = useState<MetricKey>('weight_kg');
  const [weight, setWeight] = useState('');
  const [water, setWater] = useState('');
  const [sugar, setSugar] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cardClass = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';
  const subtleClass = isDark
    ? 'bg-slate-800/70 border-slate-700'
    : 'bg-slate-50 border-slate-200/80';
  const inputClass = isDark
    ? 'bg-slate-800 border-slate-700 text-white'
    : 'bg-white border-slate-200 text-slate-900';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

  const loadLogs = async () => {
    if (!isSupabaseConfigured || !userId) return;
    setLoading(true);
    setError('');
    const { data, error: fetchErr } = await supabase
      .from('health_logs')
      .select('id, log_date, weight_kg, water_cups, blood_sugar, notes')
      .eq('user_id', userId)
      .order('log_date', { ascending: false })
      .limit(14);

    if (fetchErr) {
      setError(
        fetchErr.message.includes('health_logs')
          ? 'Run supabase/migration_v5_health_tracker.sql in Supabase SQL Editor to enable online health tracking.'
          : fetchErr.message
      );
    } else {
      setLogs((data || []) as HealthLog[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadLogs();
  }, [userId]);

  const handleAddLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight && !water && !sugar) {
      setError('Enter at least one value (weight, water, or blood sugar).');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = {
        user_id: userId,
        log_date: new Date().toISOString().slice(0, 10),
        weight_kg: weight ? Number(weight) : null,
        water_cups: water ? Number(water) : null,
        blood_sugar: sugar ? Number(sugar) : null,
        notes: notes.trim() || null,
      };
      const { error: insErr } = await supabase.from('health_logs').insert(payload);
      if (insErr) {
        setError(
          insErr.message.includes('health_logs')
            ? 'Run supabase/migration_v5_health_tracker.sql in Supabase SQL Editor first.'
            : insErr.message
        );
        return;
      }
      setWeight('');
      setWater('');
      setSugar('');
      setNotes('');
      await loadLogs();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setLogs((prev) => prev.filter((l) => l.id !== id));
    await supabase.from('health_logs').delete().eq('id', id);
  };

  const activeMeta = METRICS.find((m) => m.key === metric)!;
  const chartPoints = [...logs]
    .reverse()
    .map((l) => ({ date: l.log_date.slice(5), value: l[metric] !== null ? Number(l[metric]) : null }))
    .filter((p): p is { date: string; value: number } => p.value !== null && !Number.isNaN(p.value));

  const maxVal = chartPoints.length > 0 ? Math.max(...chartPoints.map((p) => p.value)) : 100;
  const minVal = chartPoints.length > 0 ? Math.min(...chartPoints.map((p) => p.value)) : 0;
  const range = Math.max(1, maxVal - minVal);

  return (
    <div className={`rounded-3xl border shadow-lg p-6 space-y-6 ${cardClass}`}>
      <div>
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-500" />
          <span>Daily Health Tracker</span>
        </h2>
        <p className={`text-xs mt-0.5 ${mutedText}`}>
          Log weight, water intake, and blood sugar to see your progress over time.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Quick Log Form */}
      <form onSubmit={handleAddLog} className={`p-4 rounded-2xl border space-y-3 ${subtleClass}`}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="72.5"
              className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`}
            />
          </div>
          <div>
            <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>Water (cups)</label>
            <input
              type="number"
              value={water}
              onChange={(e) => setWater(e.target.value)}
              placeholder="8"
              className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`}
            />
          </div>
          <div>
            <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>Blood Sugar (mg/dL)</label>
            <input
              type="number"
              value={sugar}
              onChange={(e) => setSugar(e.target.value)}
              placeholder="95"
              className={`w-full px-3 py-2 rounded-xl border text-xs ${inputClass}`}
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional note (e.g. fasting reading, after morning walk)"
            className={`flex-1 px-3 py-2 rounded-xl border text-xs ${inputClass}`}
          />
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            <span>Log Today</span>
          </button>
        </div>
      </form>

      {/* Metric Switcher + SVG Trend Chart */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {METRICS.map((m) => {
            const Icon = m.icon;
            const active = metric === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMetric(m.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : `${subtleClass} hover:border-emerald-400`
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className={`p-4 rounded-2xl border ${subtleClass}`}>
          {loading ? (
            <div className="h-36 flex items-center justify-center text-xs text-slate-500 gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              Loading logs...
            </div>
          ) : chartPoints.length === 0 ? (
            <div className={`h-32 flex items-center justify-center text-xs ${mutedText}`}>
              No {activeMeta.label.toLowerCase()} entries yet—log your first value above!
            </div>
          ) : (
            <div className="flex items-end gap-3 h-36 pt-4">
              {chartPoints.map((pt, idx) => {
                const heightPct =
                  chartPoints.length === 1 ? 65 : 22 + ((pt.value - minVal) / range) * 78;
                return (
                  <div key={`${pt.date}-${idx}`} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[10px] font-mono font-bold">{pt.value}</span>
                    <div
                      className="w-full max-w-[36px] rounded-t-xl transition-all duration-300"
                      style={{ height: `${heightPct}%`, backgroundColor: activeMeta.color }}
                      title={`${pt.date}: ${pt.value} ${activeMeta.unit}`}
                    />
                    <span className={`text-[10px] font-mono ${mutedText}`}>{pt.date}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Entries */}
      {logs.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Recent Logs
          </h3>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {logs.map((l) => (
              <div
                key={l.id}
                className={`px-4 py-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${subtleClass}`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono font-bold">{l.log_date}</span>
                  {l.weight_kg !== null && <span>⚖️ {l.weight_kg} kg</span>}
                  {l.water_cups !== null && <span>💧 {l.water_cups} cups</span>}
                  {l.blood_sugar !== null && <span>🩸 {l.blood_sugar} mg/dL</span>}
                  {l.notes && <span className={`italic ${mutedText}`}>“{l.notes}”</span>}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(l.id)}
                  className="text-slate-400 hover:text-red-500 p-1"
                  title="Delete entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
