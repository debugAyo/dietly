import React, { useState } from 'react';
import { Leaf, Utensils, ShieldCheck, RefreshCw, BookmarkCheck, LogOut, CheckCircle2 } from 'lucide-react';
import { RecipeCardData } from '../types';

interface DashboardViewProps {
  healthGoal: string;
  inventory: string[];
  onLogout: () => void;
  onReOnboard: () => void;
  surname?: string;
}

const SAMPLE_RECIPES: Record<string, RecipeCardData> = {
  diabetes: {
    id: 'rec_diabetes',
    title: 'Ofada Rice with Ayamase & Titus Fish',
    description: 'A low-glycemic traditional powerhouse meal combining unpolished Ofada brown rice with antioxidant-rich green pepper stew and omega-3 mackerel.',
    prepTime: '20 mins',
    cookTime: '35 mins',
    servings: 'Feeds 2 people',
    calories: 450,
    healthScore: 98,
    traditionalMeasurements: [
      '1 Derica of Brown Ofada Rice',
      '2 cooking spoons of Unrefined Palm Oil',
      '1 milk cup of Ground Crayfish',
      '4 fresh Atarodo (Scotch Bonnet) peppers',
    ],
    ingredientBreakdown: [
      { name: 'Brown Ofada Rice', role: 'Slow-release complex carbohydrates that prevent postprandial blood sugar spikes.' },
      { name: 'Ugu & Green Tatashe', role: 'High dietary fiber and polyphenol antioxidants supporting insulin receptor sensitivity.' },
      { name: 'Titus Fish', role: 'Rich in EPA/DHA omega-3 fatty acids reducing systemic vascular inflammation.' },
    ],
    steps: [
      'Thoroughly wash the Derica of Ofada rice in warm water. Boil with 3 cups of water until tender yet firm.',
      'Blend green tatashe and atarodo coarsely. Boil the pepper puree until excess water dries out.',
      'Heat palm oil in a pot until slightly bleached, add chopped onions and fermented Iru for gut health.',
      'Add the boiled pepper mix, crayfish, and diced Titus fish. Simmer for 15 minutes on medium heat.',
      'Serve the fragrant Ayamase stew over steaming Ofada rice.',
    ],
  },
  weight: {
    id: 'rec_weight',
    title: 'Unripe Plantain Porridge with Efo & Smoked Fish',
    description: 'A mineral-dense, high-fiber pot of green plantain cubes simmered with crayfish, smoked catfish, and tender spinach greens.',
    prepTime: '15 mins',
    cookTime: '30 mins',
    servings: 'Feeds 2 people',
    calories: 390,
    healthScore: 95,
    traditionalMeasurements: [
      '3 fingers of Unripe Plantain',
      '1 medium Smoked Catfish head',
      '3 cooking spoons of Ground Crayfish',
      '2 handfuls of fresh Efo Tete (Spinach)',
    ],
    ingredientBreakdown: [
      { name: 'Unripe Plantain', role: 'Resistant starch feeds beneficial gut flora and promotes prolonged satiety.' },
      { name: 'Efo Tete (Spinach)', role: 'Low calorie, high volume micronutrients rich in iron and calcium.' },
      { name: 'Smoked Catfish', role: 'Lean, high-biological-value protein supporting metabolic muscle preservation.' },
    ],
    steps: [
      'Peel and dice the unripe plantains into bite-sized cubes.',
      'In a pot, combine the plantains, chopped onions, smoked fish, crayfish, and 2 cups of water.',
      'Cover and cook on medium heat for 20 minutes until plantain cubes are fork-tender.',
      'Mash a few plantain cubes gently to thicken the broth naturally.',
      'Stir in fresh spinach greens and 1 cooking spoon of palm oil. Simmer for 3 minutes.',
    ],
  },
  immunity: {
    id: 'rec_immunity',
    title: 'Ugu & Titus Fish Pepper Soup',
    description: 'A deeply restorative, spicy broth loaded with antimicrobial ginger, garlic, scent leaves, and vitamin-rich pumpkin leaves.',
    prepTime: '15 mins',
    cookTime: '25 mins',
    servings: 'Feeds 2 people',
    calories: 310,
    healthScore: 99,
    traditionalMeasurements: [
      '2 cutlets of Titus Fish',
      '1 bunch of fresh Ugu (Pumpkin Leaves)',
      '4 fresh Scent Leaves (Nchanwu)',
      '1 tablespoon of Ginger & Garlic paste',
    ],
    ingredientBreakdown: [
      { name: 'Ginger & Garlic', role: 'Potent natural antiviral and antibacterial compounds enhancing white blood cell response.' },
      { name: 'Scent Leaf', role: 'Essential oils with strong antimicrobial properties that soothe respiratory health.' },
      { name: 'Ugu Leaves', role: 'High Vitamin C, iron, and beta-carotene for cellular immunity.' },
    ],
    steps: [
      'Wash Titus fish cutlets thoroughly with warm salt water.',
      'In a medium pot, add 3 cups of water, minced onions, ginger, garlic, pepper soup spices, and crayfish. Bring to a boil.',
      'Add Titus fish cutlets and simmer gently for 10 minutes.',
      'Stir in chopped Ugu and shredded scent leaves. Simmer for 2 minutes to lock in active nutrients.',
      'Serve piping hot.',
    ],
  },
  blood_pressure: {
    id: 'rec_pressure',
    title: 'Garden Egg & Yam Pottage (Asaro)',
    description: 'A potassium-rich, low-sodium pottage made with nutrient-dense garden eggs, diced puna yam, and shredded stockfish.',
    prepTime: '20 mins',
    cookTime: '35 mins',
    servings: 'Feeds 2 people',
    calories: 410,
    healthScore: 96,
    traditionalMeasurements: [
      '4 tubers of Garden Eggs (diced)',
      '2 milk cups of Puna Yam cubes',
      '1 cup of shredded Stockfish (Okporoko)',
      '2 cooking spoons of Palm Oil',
    ],
    ingredientBreakdown: [
      { name: 'Garden Eggs', role: 'Exceptional potassium-to-sodium ratio supporting healthy arterial walls and blood pressure.' },
      { name: 'Stockfish', role: 'Clean lean protein with zero saturated fats.' },
      { name: 'Puna Yam', role: 'Complex carbohydrates providing steady sustained energy without glycemic turbulence.' },
    ],
    steps: [
      'Peel and cube the puna yam and wash garden eggs.',
      'In a pot, cook yam cubes with stockfish, onions, crayfish, and water until soft.',
      'Add diced garden eggs into the pot during the last 10 minutes of cooking.',
      'Drizzle unrefined palm oil and season with minimal sea salt.',
      'Mash lightly and serve warm.',
    ],
  },
};

export const DashboardView: React.FC<DashboardViewProps> = ({ healthGoal, inventory, onLogout, onReOnboard, surname }) => {
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const recipe = SAMPLE_RECIPES[healthGoal] || SAMPLE_RECIPES['diabetes'];

  return (
    <div className="min-h-screen bg-[#fcfdfd] text-slate-900 flex flex-col justify-between">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#fcfdfd]/95 backdrop-blur-md border-b border-emerald-900/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Leaf className="w-5 h-5" />
            </div>
            <span>Diet<span className="text-emerald-600">ly</span></span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-200 text-emerald-900 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Goal: {healthGoal.toUpperCase()}</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center">
                {surname ? surname.substring(0, 2).toUpperCase() : 'DA'}
              </div>
              <span className="text-xs font-semibold text-slate-900">Dr. {surname || 'Adebayo'}</span>
            </div>

            <button
              onClick={onLogout}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-red-600 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Generated Recipe View */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3">
              ✨ Personalized Nigerian Meal Generated
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">{recipe.title}</h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">{recipe.description}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onReOnboard}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Re-roll Ingredients</span>
            </button>
            <button
              onClick={() => setIsSaved(!isSaved)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                isSaved ? 'bg-emerald-600 text-white shadow-md' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isSaved ? 'Saved to Pantry ✓' : 'Save to Pantry'}</span>
            </button>
          </div>
        </div>

        {/* Full Meal Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-center font-mono">
            <div>
              <p className="text-xs text-slate-500 font-sans">Prep Time</p>
              <p className="text-base font-bold text-slate-900">{recipe.prepTime}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-sans">Cook Time</p>
              <p className="text-base font-bold text-slate-900">{recipe.cookTime}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-sans">Servings</p>
              <p className="text-base font-bold text-emerald-600">{recipe.servings}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-sans">Health Score</p>
              <p className="text-base font-bold text-emerald-600">{recipe.healthScore}/100</p>
            </div>
          </div>

          {/* Authentic Nigerian Measurements */}
          <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
              <Utensils className="w-5 h-5 text-amber-700" />
              <span>Authentic Nigerian Measurements</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {recipe.traditionalMeasurements.map((meas, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-amber-200/60 text-xs font-semibold text-amber-900">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  <span>{meas}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ingredient Health Breakdown */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Why This Matches Your Health Goal</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recipe.ingredientBreakdown.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h4 className="font-bold text-sm text-slate-900">{item.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Cooking Instructions */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Step-by-Step Cooking Preparation</h3>
            <div className="space-y-3">
              {recipe.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm">
                  <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 font-mono shadow-sm">
                    {idx + 1}
                  </span>
                  <p className="text-slate-700 leading-relaxed pt-0.5">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Dietly Inc. Food as medicine.</p>
      </footer>
    </div>
  );
};
