import React, { useState } from 'react';
import { Leaf, ArrowRight, ArrowLeft, Check, Plus, Search, Sparkles } from 'lucide-react';
import { HealthGoalOption, IngredientCategory } from '../types';

interface OnboardingViewProps {
  onComplete: (data: { healthGoal: string; inventory: string[] }) => void;
  onBack: () => void;
}

const HEALTH_GOALS: HealthGoalOption[] = [
  { id: 'diabetes', name: 'Blood Sugar / Diabetes (Low GI)', description: 'Stabilize postprandial glucose levels with high fiber and low glycemic traditional meals.', icon: '📉' },
  { id: 'weight', name: 'Weight Management', description: 'Portion-controlled, nutrient-dense meals designed for healthy metabolism and fat loss.', icon: '⚖️' },
  { id: 'immunity', name: 'Immunity & Vitality', description: 'Loaded with ginger, garlic, scent leaf, and antioxidant-rich local greens.', icon: '⚡' },
  { id: 'blood_pressure', name: 'Blood Pressure / Low Sodium', description: 'Heart-healthy potassium-rich foods and omega-3 fatty acids for cardiovascular wellness.', icon: '❤️' },
];

const INGREDIENT_CATEGORIES: IngredientCategory[] = [
  { category: 'Swallows & Carbs', items: ['Yam', 'Brown Ofada Rice', 'Garri (Ijebu)', 'Semo', 'Unripe Plantain', 'Sweet Potato'] },
  { category: 'Soups & Bases', items: ['Egusi', 'Obe Ata (Pepper Base)', 'Ogbono', 'Banga', 'Ewedu'] },
  { category: 'Proteins', items: ['Titus Fish (Mackerel)', 'Crayfish', 'Ponmo (Lean)', 'Eggs', 'Fresh Catfish', 'Stockfish'] },
  { category: 'Veggies & Herbs', items: ['Ugu (Pumpkin Leaves)', 'Garden Egg', 'Waterleaf', 'Ginger & Garlic', 'Uziza Leaves', 'Iru (Locust Beans)'] },
];

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState<number>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('diabetes');
  const [inventory, setInventory] = useState<string[]>(['Titus Fish (Mackerel)', 'Ugu (Pumpkin Leaves)', 'Brown Ofada Rice', 'Egusi']);
  const [customInput, setCustomInput] = useState<string>('');

  const toggleIngredient = (item: string) => {
    if (inventory.includes(item)) {
      setInventory(inventory.filter((i) => i !== item));
    } else {
      setInventory([...inventory, item]);
    }
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim() && !inventory.includes(customInput.trim())) {
      setInventory([...inventory, customInput.trim()]);
      setCustomInput('');
    }
  };

  const handleFinish = () => {
    onComplete({ healthGoal: selectedGoal, inventory });
  };

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col justify-between">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Leaf className="w-5 h-5" />
            </div>
            <span>Diet<span className="text-emerald-600">ly</span></span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 font-mono">
            <span>STEP {step} OF 2</span>
            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full bg-emerald-600 transition-all ${step === 1 ? 'w-1/2' : 'w-full'}`}></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content: Multi-step Wizard */}
      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full">
        {step === 1 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-2 text-center max-w-xl mx-auto">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">What is your primary health goal?</h2>
              <p className="text-sm text-slate-600">We tailor macro and micronutrient ratios to match your clinical wellness objective.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HEALTH_GOALS.map((goal) => {
                const isSelected = selectedGoal === goal.id;
                return (
                  <button
                    key={goal.id}
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`p-6 rounded-3xl border text-left transition-all flex flex-col justify-between space-y-4 ${
                      isSelected
                        ? 'bg-emerald-50/80 border-emerald-500 shadow-lg shadow-emerald-600/10 ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-3">
                      <span className="text-3xl">{goal.icon}</span>
                      <h3 className={`font-bold text-base ${isSelected ? 'text-emerald-900' : 'text-slate-900'}`}>
                        {goal.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{goal.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {isSelected ? 'Selected Goal' : 'Click to select'}
                      </span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isSelected ? 'bg-emerald-600 text-white' : 'border border-slate-300'}`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-8 border-t border-slate-200">
              <button
                onClick={onBack}
                className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
              <button
                onClick={() => setStep(2)}
                className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
              >
                <span>Continue to Pantry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-2 text-center max-w-xl mx-auto">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Your Nigerian Kitchen Inventory</h2>
              <p className="text-sm text-slate-600">Select the local ingredients you have or add custom items to generate your customized meal plan.</p>
            </div>

            {/* Selected Container with Removable Tags */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                  Selected Ingredients ({inventory.length})
                </span>
                <span className="text-xs text-emerald-700">Click any tag to remove</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {inventory.length === 0 ? (
                  <span className="text-xs text-slate-500 italic">No ingredients selected. Choose from below or add custom.</span>
                ) : (
                  inventory.map((item) => (
                    <span
                      key={item}
                      onClick={() => toggleIngredient(item)}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-xl cursor-pointer hover:bg-emerald-700 transition-colors shadow-sm"
                    >
                      <span>{item}</span>
                      <span className="text-emerald-200 hover:text-white font-bold">×</span>
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Custom Input Combobox */}
            <form onSubmit={handleAddCustom} className="relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Type any Nigerian ingredient (e.g., Uziza, Dry fish) and press Enter..."
                className="w-full pl-11 pr-28 py-3.5 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600 bg-white shadow-sm"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors"
              >
                Add Item
              </button>
            </form>

            {/* Categorical Pills */}
            <div className="space-y-6">
              {INGREDIENT_CATEGORIES.map((cat) => (
                <div key={cat.category} className="space-y-3 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{cat.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => {
                      const isSelected = inventory.includes(item);
                      return (
                        <button
                          key={item}
                          onClick={() => toggleIngredient(item)}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          {item} {isSelected && '✓'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-8 border-t border-slate-200">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleFinish}
                disabled={inventory.length === 0}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-base shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all flex items-center gap-3 disabled:opacity-50"
              >
                <Sparkles className="w-5 h-5" />
                <span>Generate Dietly Plan ✨</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Dietly Inc. Food as medicine.</p>
      </footer>
    </div>
  );
};
