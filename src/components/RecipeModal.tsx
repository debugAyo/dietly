import React from 'react';
import { X, Clock, Flame, ShieldCheck, CheckCircle2, Utensils } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto my-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Health Goal: {recipe.healthGoal}
            </span>
            {recipe.isAiGenerated && (
              <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold uppercase tracking-wider">
                ✨ Gemini AI Custom Recipe
              </span>
            )}
          </div>

          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">{recipe.title}</h2>
            <p className="text-slate-600 mt-2 leading-relaxed">{recipe.description}</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-center font-mono">
            <div>
              <p className="text-xs text-slate-500 font-sans">Prep</p>
              <p className="text-base font-bold text-slate-900">{recipe.prepTime}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-sans">Cook</p>
              <p className="text-base font-bold text-slate-900">{recipe.cookTime}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-sans">Calories</p>
              <p className="text-base font-bold text-slate-900">{recipe.calories} kcal</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-sans">Health Score</p>
              <p className="text-base font-bold text-emerald-600">{recipe.healthScore}/100</p>
            </div>
          </div>

          {/* Traditional Measurements Note */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-start gap-3">
            <Utensils className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">Traditional Nigerian Measurements</h4>
              <p className="text-sm text-amber-800 mt-1">{recipe.traditionalUnitNote}</p>
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Ingredients</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredients.map((ing, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-sm">
                  <span className="font-medium text-slate-800">{ing.name}</span>
                  <span className="text-emerald-700 font-semibold font-mono">{ing.amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Cooking Instructions</h3>
            <div className="space-y-3">
              {recipe.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/60 text-sm">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                    {idx + 1}
                  </span>
                  <p className="text-slate-700 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Health Benefits */}
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-bold">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Clinical & Nutritional Benefits</span>
            </div>
            <ul className="space-y-2">
              {recipe.healthBenefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
