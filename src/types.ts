export type ViewState = 'landing' | 'onboarding' | 'dashboard' | 'about' | 'team' | 'clinical' | 'login';

export interface Ingredient {
  id: string;
  name: string;
  category: 'Proteins' | 'Veggies & Herbs' | 'Carbs & Tubers' | 'Oils & Condiments' | 'Legumes & Nuts';
  icon: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  calories: number;
  healthScore: number;
  traditionalUnitNote: string;
  ingredients: {
    name: string;
    amount: string;
    category: string;
  }[];
  steps: string[];
  healthBenefits: string[];
  healthGoal: string;
  image?: string;
  isAiGenerated?: boolean;
}

export interface Dietitian {
  id: string;
  name: string;
  title: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  image: string;
  availableSlot: string;
}

export interface UserProfile {
  name: string;
  email: string;
  healthGoals: string[];
  pantry: string[];
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface HealthGoalOption {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface IngredientCategory {
  category: string;
  items: string[];
}

export interface RecipeCardData {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  calories: number;
  healthScore: number;
  traditionalMeasurements: string[];
  ingredientBreakdown: {
    name: string;
    role: string;
  }[];
  steps: string[];
}
