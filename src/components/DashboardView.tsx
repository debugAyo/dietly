import React, { useEffect, useState } from 'react';
import {
  Leaf,
  Utensils,
  ShieldCheck,
  BookmarkCheck,
  LogOut,
  CheckCircle2,
  Sparkles,
  Send,
  Loader2,
  MessageSquare,
  Sun,
  Moon,
  Trees,
  Users,
  Plus,
  Trash2,
  Shield,
  ChefHat,
  HeartPulse,
  CalendarDays,
  Activity,
  Globe,
} from 'lucide-react';
import { RecipeCardData, UserProfile, ChatMessage } from '../types';
import { getAccessToken, supabase, isSupabaseConfigured } from '../lib/supabase';
import { ProfileModal } from './ProfileModal';
import { AdminPanel } from './AdminPanel';
import { WeeklyPlannerTab } from './WeeklyPlannerTab';
import { HealthTrackerTab } from './HealthTrackerTab';

type DashboardTheme = 'light' | 'dark' | 'forest';
type DashboardTab = 'meal' | 'weekly' | 'tracker' | 'pantry' | 'saved' | 'admin';

const CHAT_LANGUAGES = [
  'English',
  'Nigerian Pidgin',
  'Yoruba',
  'Igbo',
  'Hausa',
] as const;

interface SavedRecipeRow {
  id: string;
  title: string;
  health_goal: string | null;
  recipe_json: RecipeCardData;
  created_at: string;
}

interface DashboardViewProps {
  user: UserProfile;
  healthGoal: string;
  inventory: string[];
  onLogout: () => void;
  onReOnboard: () => void;
  onProfileUpdated: (updated: UserProfile) => void;
  onReplayTour: () => void;
}

const ROLE_LABELS: Record<UserProfile['role'], string> = {
  user: 'Member',
  nutritionist: 'Nutritionist',
  admin: 'Admin',
};

function renderInlineFormatting(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches **bold** (including nested *italic* inside), __bold__, or single *italic* / _italic_
  const pattern = /\*\*(.+?)\*\*|__(.+?)__|\*([^*\n]+?)\*|_([^_\n]+?)_/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`t-${key++}`}>
          {text.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    if (match[1] !== undefined || match[2] !== undefined) {
      nodes.push(
        <strong key={`b-${key++}`} className="font-bold">
          {renderInlineFormatting(match[1] ?? match[2])}
        </strong>
      );
    } else if (match[3] !== undefined || match[4] !== undefined) {
      nodes.push(
        <em key={`i-${key++}`} className="italic">
          {match[3] ?? match[4]}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`t-${key++}`}>{text.slice(lastIndex)}</React.Fragment>
    );
  }
  return nodes;
}

function renderFormattedMessage(text: string): React.ReactNode {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (/^[-*•]\s+/.test(trimmed)) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
              <span>{renderInlineFormatting(trimmed.replace(/^[-*•]\s+/, ''))}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

const SAMPLE_RECIPES: Record<string, RecipeCardData> = {
  diabetes: {
    id: 'rec_diabetes',
    title: 'Ofada Rice with Ayamase & Titus Fish',
    description:
      'A low-glycemic traditional powerhouse meal combining unpolished Ofada brown rice with antioxidant-rich green pepper stew and omega-3 mackerel.',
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
    description:
      'A mineral-dense, high-fiber pot of green plantain cubes simmered with crayfish, smoked catfish, and tender spinach greens.',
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
      'Peel and dice unripe plantains into bite-sized cubes. Boil with minced ginger and onions.',
      'Add shredded smoked catfish, ground crayfish, and coarsely blended tatashe.',
      'Simmer until plantain cubes soften and begin thickening the broth naturally.',
      'Stir in chopped Efo Tete leaves and cook for 3 final minutes.',
    ],
  },
  heart: {
    id: 'rec_heart',
    title: 'Garden Egg & Yam Pottage (Asaro)',
    description:
      'A potassium-rich, low-sodium pottage made with nutrient-dense garden eggs, diced puna yam, and shredded stockfish.',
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

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  healthGoal,
  inventory,
  onLogout,
  onProfileUpdated,
  onReplayTour,
}) => {
  const [theme, setTheme] = useState<DashboardTheme>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('dietly_theme') : null;
    return saved === 'dark' || saved === 'forest' ? saved : 'light';
  });
  const [activeTab, setActiveTab] = useState<DashboardTab>('meal');
  const [isSaved, setIsSaved] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [aiRecipe, setAiRecipe] = useState<RecipeCardData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState('');
  const [servings, setServings] = useState<number>(user.householdSize || 2);
  const [mealType, setMealType] = useState<string>('Dinner');
  const [cookTimePref, setCookTimePref] = useState<string>('30–45 mins');
  const [craving, setCraving] = useState<string>('');
  const [showSample, setShowSample] = useState<boolean>(false);
  const [selectedGoal, setSelectedGoal] = useState<string>(healthGoal);
  const [pantryList, setPantryList] = useState<string[]>(inventory);
  const [newItem, setNewItem] = useState('');
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipeRow[]>([]);

  const firstName = (user.name || user.username || 'Friend').split(/\s+/)[0];

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: `Welcome, ${firstName}! I'm Dr. Nkechi, your Nigerian clinical nutrition assistant. What do you need help with today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLanguage, setChatLanguage] = useState<string>('English');
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [weeklyChatsUsed, setWeeklyChatsUsed] = useState<number>(0);
  const isAdmin = user.role === 'admin';
  const WEEKLY_LIMIT = 25;
  const limitReached = !isAdmin && weeklyChatsUsed >= WEEKLY_LIMIT;

  const isDark = theme === 'dark';
  const isForest = theme === 'forest';

  const bgClass = isDark
    ? 'bg-slate-950 text-slate-100'
    : isForest
    ? 'bg-[#eef6f2] text-emerald-950'
    : 'bg-[#fcfdfd] text-slate-900';

  const headerClass = isDark
    ? 'bg-slate-950/90 border-slate-800'
    : isForest
    ? 'bg-[#e6f2ec]/95 border-emerald-900/15'
    : 'bg-[#fcfdfd]/95 border-emerald-900/10';

  const cardClass = isDark
    ? 'bg-slate-900 border-slate-800 text-slate-100'
    : isForest
    ? 'bg-white/95 border-emerald-200/80 text-emerald-950'
    : 'bg-white border-slate-200 text-slate-900';

  const subtleCardClass = isDark
    ? 'bg-slate-800/70 border-slate-700'
    : isForest
    ? 'bg-emerald-50/70 border-emerald-200/70'
    : 'bg-slate-50 border-slate-200/80';

  const mutedText = isDark ? 'text-slate-400' : isForest ? 'text-emerald-800/70' : 'text-slate-500';

  const setAndSaveTheme = (next: DashboardTheme) => {
    setTheme(next);
    try {
      localStorage.setItem('dietly_theme', next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    setPantryList(inventory);
  }, [inventory]);

  useEffect(() => {
    if (user.householdSize) setServings(user.householdSize);
  }, [user.householdSize]);

  // Load persisted chat history & saved recipes from Supabase
  useEffect(() => {
    if (!isSupabaseConfigured || !user.id) return;
    supabase
      .from('chat_messages')
      .select('sender, text, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(40)
      .then(({ data }) => {
        if (data && data.length > 0) {
          setChatMessages(
            data.map((m) => ({
              sender: m.sender as 'user' | 'ai',
              text: m.text,
              timestamp: new Date(m.created_at).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }))
          );
        }
      });

    supabase
      .from('saved_recipes')
      .select('id, title, health_goal, recipe_json, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setSavedRecipes(data as SavedRecipeRow[]);
      });

    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    supabase
      .from('chat_messages')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('sender', 'user')
      .gte('created_at', weekAgo)
      .then(({ count }) => {
        if (typeof count === 'number') setWeeklyChatsUsed(count);
      });
  }, [user.id]);

  const recipe = aiRecipe || SAMPLE_RECIPES[healthGoal] || SAMPLE_RECIPES['diabetes'];
  const displayName = user.name || user.username || 'Member';
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase() || 'U';

  const handleGenerateAiMeal = async () => {
    setIsGenerating(true);
    setGenError('');
    setActiveTab('meal');
    try {
      const token = await getAccessToken();
      const res = await fetch('/api/gemini/generate-meal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ingredients: pantryList,
          healthGoal: selectedGoal,
          dietaryPreference: user.dietaryPreference || 'None',
          servings,
          mealType,
          cookTimePreference: cookTimePref,
          craving,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGenError(data.error || 'Could not generate AI meal.');
        return;
      }
      const mapped: RecipeCardData = {
        id: 'ai_' + Date.now(),
        title: data.title,
        description: data.description,
        prepTime: data.prepTime || '20 mins',
        cookTime: data.cookTime || '35 mins',
        servings: `Feeds ${servings} ${servings === 1 ? 'person' : 'people'}`,
        calories: data.calories || 420,
        healthScore: data.healthScore || 92,
        traditionalMeasurements: [
          data.traditionalUnitNote,
          ...(Array.isArray(data.ingredients)
            ? data.ingredients.slice(0, 6).map((i: any) => `${i.amount} ${i.name}`)
            : []),
        ].filter(Boolean),
        ingredientBreakdown: Array.isArray(data.healthBenefits)
          ? data.healthBenefits.slice(0, 3).map((b: string, idx: number) => ({
              name: `Health Benefit ${idx + 1}`,
              role: b,
            }))
          : [],
        steps: Array.isArray(data.steps) ? data.steps : [],
      };
      setAiRecipe(mapped);
      setIsSaved(false);
    } catch {
      setGenError('Network error while generating meal.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveRecipe = async () => {
    setIsSaved(true);
    if (isSupabaseConfigured && user.id) {
      const { data } = await supabase
        .from('saved_recipes')
        .insert({
          user_id: user.id,
          title: recipe.title,
          health_goal: healthGoal,
          recipe_json: recipe,
        })
        .select('id, title, health_goal, recipe_json, created_at')
        .single();
      if (data) {
        setSavedRecipes((prev) => [data as SavedRecipeRow, ...prev]);
      }
    }
  };

  const handleDeleteSaved = async (id: string) => {
    setSavedRecipes((prev) => prev.filter((r) => r.id !== id));
    if (isSupabaseConfigured && user.id) {
      await supabase.from('saved_recipes').delete().eq('id', id);
    }
  };

  const syncPantry = async (next: string[]) => {
    setPantryList(next);
    onProfileUpdated({ ...user, pantry: next });
    if (isSupabaseConfigured && user.id) {
      await supabase
        .from('profiles')
        .update({ inventory: next, updated_at: new Date().toISOString() })
        .eq('id', user.id);
    }
  };

  const sendChatMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || isSendingChat || limitReached) return;

    setChatInput('');
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages((prev) => [...prev, { sender: 'user', text: clean, timestamp: now }]);
    setIsSendingChat(true);
    if (!isAdmin) {
      setWeeklyChatsUsed((prev) => prev + 1);
    }

    if (isSupabaseConfigured && user.id) {
      const { error: userChatErr } = await supabase
        .from('chat_messages')
        .insert({ user_id: user.id, sender: 'user', text: clean });
      if (userChatErr) {
        console.error('Failed to save user chat message:', userChatErr.message);
      }
    }

    const recentHistory = chatMessages.slice(-6).map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    try {
      const token = await getAccessToken();
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          message: clean,
          language: chatLanguage,
          history: recentHistory,
          userName: firstName,
        }),
      });
      const data = await res.json();
      const replyText = res.ok
        ? data.reply
        : data.error || 'Could not reach Dr. Nkechi right now.';
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setChatMessages((prev) => [...prev, { sender: 'ai', text: replyText, timestamp: replyTime }]);

      if (res.ok && isSupabaseConfigured && user.id) {
        const { error: aiChatErr } = await supabase
          .from('chat_messages')
          .insert({ user_id: user.id, sender: 'ai', text: replyText });
        if (aiChatErr) {
          console.error('Failed to save AI chat message:', aiChatErr.message);
        }
      }
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Network error while connecting to Dr. Nkechi. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsSendingChat(false);
    }
  };

  const quickPrompts = [
    `Plan dinner for ${servings} people`,
    `Low-sugar Nigerian breakfast`,
    `Herbs for blood pressure`,
  ];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${bgClass}`}>
      {/* Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b px-6 py-3.5 ${headerClass}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-bold text-xl tracking-tight">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <Leaf className="w-5 h-5" />
            </div>
            <span>
              Diet<span className="text-emerald-600">ly</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Theme Switcher */}
            <div
              className={`hidden sm:flex items-center gap-1 p-1 rounded-full border ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
              role="group"
              aria-label="Theme switcher"
            >
              {(
                [
                  { id: 'light', icon: Sun, label: 'Light' },
                  { id: 'dark', icon: Moon, label: 'Dark' },
                  { id: 'forest', icon: Trees, label: 'Forest' },
                ] as const
              ).map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAndSaveTheme(id)}
                  title={`${label} theme`}
                  className={`p-1.5 rounded-full transition-all ${
                    theme === id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-400 hover:text-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            {user.role === 'admin' && (
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all ${
                  activeTab === 'admin'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                }`}
                title="Open Admin Section"
              >
                <Shield className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsProfileOpen(true)}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-full border transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-700 hover:bg-slate-800'
                  : 'bg-white border-slate-200 hover:bg-slate-100'
              }`}
              title="Edit Profile"
            >
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={displayName}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center">
                  {initials}
                </div>
              )}
              <span className="text-xs font-semibold max-w-[130px] truncate">{displayName}</span>
              <span
                className={`hidden md:inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase rounded ${
                  user.role === 'admin'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {ROLE_LABELS[user.role]}
              </span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className={`px-3 py-2 text-xs font-semibold hover:text-red-500 transition-colors flex items-center gap-1.5 ${mutedText}`}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full space-y-6">
        {/* Welcome Banner + Quick Stats Strip */}
        <section className={`rounded-3xl border p-6 shadow-sm ${cardClass}`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Personal Nutrition Dashboard
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
                Welcome back, {firstName}!
              </h1>
              <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                Ready to cook something healthy for{' '}
                <strong className="text-emerald-600">
                  {servings} {servings === 1 ? 'person' : 'people'}
                </strong>{' '}
                today?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${subtleCardClass}`}
              >
                <Users className="w-4 h-4 text-emerald-600" />
                <span>People:</span>
                <select
                  value={servings}
                  onChange={(e) => setServings(Number(e.target.value))}
                  aria-label="Number of people"
                  className="bg-transparent font-bold focus:outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={n} className="text-slate-900">
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={handleGenerateAiMeal}
                disabled={isGenerating}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-60"
              >
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>{isGenerating ? 'Generating...' : `Generate Meal for ${servings}`}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className={`p-3.5 rounded-2xl border ${subtleCardClass}`}>
              <p className={`text-[11px] font-semibold flex items-center gap-1.5 ${mutedText}`}>
                <HeartPulse className="w-3.5 h-3.5 text-emerald-500" /> Health Goal
              </p>
              <p className="text-base font-extrabold capitalize mt-1">{healthGoal}</p>
            </div>
            <div className={`p-3.5 rounded-2xl border ${subtleCardClass}`}>
              <p className={`text-[11px] font-semibold flex items-center gap-1.5 ${mutedText}`}>
                <Users className="w-3.5 h-3.5 text-emerald-500" /> Cooking For
              </p>
              <p className="text-base font-extrabold mt-1">
                {servings} {servings === 1 ? 'person' : 'people'}
              </p>
            </div>
            <div className={`p-3.5 rounded-2xl border ${subtleCardClass}`}>
              <p className={`text-[11px] font-semibold flex items-center gap-1.5 ${mutedText}`}>
                <ChefHat className="w-3.5 h-3.5 text-emerald-500" /> Pantry In Stock
              </p>
              <p className="text-base font-extrabold mt-1">{pantryList.length} items</p>
            </div>
            <div className={`p-3.5 rounded-2xl border ${subtleCardClass}`}>
              <p className={`text-[11px] font-semibold flex items-center gap-1.5 ${mutedText}`}>
                <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" /> Saved Recipes
              </p>
              <p className="text-base font-extrabold mt-1">{savedRecipes.length} saved</p>
            </div>
          </div>
        </section>

        {/* Dashboard Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'meal', label: 'Meal Plan', icon: Utensils },
              { id: 'weekly', label: 'Weekly Plan', icon: CalendarDays },
              { id: 'tracker', label: 'Health Tracker', icon: Activity },
              { id: 'pantry', label: 'My Pantry', icon: ChefHat },
              { id: 'saved', label: `Saved (${savedRecipes.length})`, icon: BookmarkCheck },
              ...(user.role === 'admin'
                ? [{ id: 'admin' as const, label: 'Admin', icon: Shield }]
                : []),
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                activeTab === id
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : `${cardClass} hover:border-emerald-400`
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Content Grid: Active Tab (Left) + Dr. Nkechi Chat (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-8 space-y-5">
            {genError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                {genError}
              </p>
            )}

            {activeTab === 'meal' && (
              <div className="space-y-5">
                {/* Interactive Meal Builder Card */}
                <div className={`rounded-3xl border shadow-lg p-6 space-y-5 ${cardClass}`}>
                  <div>
                    <h2 className="text-xl font-extrabold flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-emerald-500" />
                      <span>What do you feel like cooking today, {firstName}?</span>
                    </h2>
                    <p className={`text-xs mt-1 ${mutedText}`}>
                      Tell us your meal type, time, and craving—we’ll build a Nigerian recipe from your pantry for {servings} {servings === 1 ? 'person' : 'people'}.
                    </p>
                  </div>

                  {/* Meal Type Chips */}
                  <div className="space-y-1.5">
                    <p className={`text-[11px] font-bold uppercase tracking-wider ${mutedText}`}>Meal Type</p>
                    <div className="flex flex-wrap gap-2">
                      {['Breakfast', 'Lunch', 'Dinner', 'Soup & Swallow', 'Light Snack'].map((mt) => (
                        <button
                          key={mt}
                          type="button"
                          onClick={() => setMealType(mt)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                            mealType === mt
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                              : `${subtleCardClass} hover:border-emerald-400`
                          }`}
                        >
                          {mt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className={`text-[11px] font-bold uppercase tracking-wider mb-1.5 ${mutedText}`}>Goal Focus</p>
                      <select
                        value={selectedGoal}
                        onChange={(e) => setSelectedGoal(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold ${
                          isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
                        }`}
                      >
                        <option value="diabetes">Blood Sugar / Diabetes</option>
                        <option value="weight">Weight Management</option>
                        <option value="heart">Heart Health & BP</option>
                        <option value="wellness">General Wellness</option>
                      </select>
                    </div>
                    <div>
                      <p className={`text-[11px] font-bold uppercase tracking-wider mb-1.5 ${mutedText}`}>Cooking Time</p>
                      <select
                        value={cookTimePref}
                        onChange={(e) => setCookTimePref(e.target.value)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold ${
                          isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
                        }`}
                      >
                        <option value="Under 20 mins">Under 20 mins (Quick)</option>
                        <option value="30-45 mins">30–45 mins</option>
                        <option value="No rush (slow-cooked)">No rush (Slow-cooked)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <p className={`text-[11px] font-bold uppercase tracking-wider mb-1.5 ${mutedText}`}>
                      Any craving or special request? (optional)
                    </p>
                    <input
                      type="text"
                      value={craving}
                      maxLength={120}
                      onChange={(e) => setCraving(e.target.value)}
                      placeholder="e.g. something spicy, no palm oil, high protein, crispy fish..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-emerald-600 ${
                        isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
                      }`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleGenerateAiMeal}
                      disabled={isGenerating}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-2 disabled:opacity-60"
                    >
                      {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      <span>{isGenerating ? 'Creating your recipe...' : `Create My ${mealType}`}</span>
                    </button>
                    {!aiRecipe && (
                      <button
                        type="button"
                        onClick={() => setShowSample((s) => !s)}
                        className={`px-4 py-2.5 rounded-xl border text-xs font-semibold ${subtleCardClass} hover:border-emerald-400`}
                      >
                        {showSample ? 'Hide Sample Meal' : 'Preview Sample Meal'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Generated / Sample Recipe Card */}
                {(aiRecipe || showSample) && (
                <div className={`rounded-3xl border shadow-lg p-6 sm:p-8 space-y-6 ${cardClass}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold mb-2">
                      ✨ {aiRecipe ? 'Live Gemini AI Recipe' : 'Sample Nigerian Meal'}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {recipe.title}
                    </h2>
                    <p className={`text-sm mt-1.5 max-w-2xl leading-relaxed ${mutedText}`}>
                      {recipe.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveRecipe}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isSaved
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    <BookmarkCheck className="w-4 h-4" />
                    <span>{isSaved ? 'Saved ✓' : 'Save Recipe'}</span>
                  </button>
                </div>

                <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl border text-center font-mono ${subtleCardClass}`}>
                  <div>
                    <p className={`text-[11px] font-sans ${mutedText}`}>Prep Time</p>
                    <p className="text-sm font-bold mt-0.5">{recipe.prepTime}</p>
                  </div>
                  <div>
                    <p className={`text-[11px] font-sans ${mutedText}`}>Cook Time</p>
                    <p className="text-sm font-bold mt-0.5">{recipe.cookTime}</p>
                  </div>
                  <div>
                    <p className={`text-[11px] font-sans ${mutedText}`}>Servings</p>
                    <p className="text-sm font-bold text-emerald-600 mt-0.5">{recipe.servings}</p>
                  </div>
                  <div>
                    <p className={`text-[11px] font-sans ${mutedText}`}>Health Score</p>
                    <p className="text-sm font-bold text-emerald-600 mt-0.5">{recipe.healthScore}/100</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-amber-50/90 border border-amber-200 space-y-3 text-amber-950">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Utensils className="w-4 h-4 text-amber-700" />
                    <span>Authentic Nigerian Measurements</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {recipe.traditionalMeasurements.map((meas, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-amber-200/70 text-xs font-semibold text-amber-900"
                      >
                        <span className="w-2 h-2 rounded-full bg-amber-600 shrink-0" />
                        <span>{meas}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {recipe.ingredientBreakdown.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-base font-bold flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      <span>Why This Matches Your Health Goal</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {recipe.ingredientBreakdown.map((item, idx) => (
                        <div key={idx} className={`p-4 rounded-2xl border space-y-1 ${subtleCardClass}`}>
                          <h4 className="font-bold text-sm">{item.name}</h4>
                          <p className={`text-xs leading-relaxed ${mutedText}`}>{item.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Cooking Steps</span>
                  </h3>
                  <ol className="space-y-2.5">
                    {recipe.steps.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                </div>
                )}
              </div>
            )}

            {activeTab === 'weekly' && (
              <WeeklyPlannerTab
                healthGoal={healthGoal}
                dietaryPreference={user.dietaryPreference}
                ingredients={pantryList}
                servings={servings}
                isDark={isDark}
              />
            )}

            {activeTab === 'tracker' && (
              <HealthTrackerTab userId={user.id} isDark={isDark} />
            )}

            {activeTab === 'pantry' && (
              <div className={`rounded-3xl border shadow-lg p-6 space-y-5 ${cardClass}`}>
                <div>
                  <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-emerald-600" />
                    <span>What’s in your kitchen?</span>
                  </h2>
                  <p className={`text-xs mt-1 ${mutedText}`}>
                    Keep your in-stock ingredients up to date so Gemini generates meals from food you actually have.
                  </p>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const v = newItem.trim();
                    if (v && !pantryList.includes(v)) {
                      syncPantry([...pantryList, v]);
                    }
                    setNewItem('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    placeholder="Add e.g. Ogbono, Okra, Titus Fish, Brown Beans..."
                    className={`flex-1 px-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-emerald-600 ${
                      isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add</span>
                  </button>
                </form>
                <div className="flex flex-wrap gap-2">
                  {pantryList.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => syncPantry(pantryList.filter((i) => i !== item))}
                      className="px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-red-50 hover:border-red-200 hover:text-red-700 transition-colors"
                    >
                      {item} ×
                    </button>
                  ))}
                  {pantryList.length === 0 && (
                    <p className={`text-xs ${mutedText}`}>No items yet—add some ingredients above!</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'saved' && (
              <div className={`rounded-3xl border shadow-lg p-6 space-y-4 ${cardClass}`}>
                <h2 className="text-xl font-extrabold flex items-center gap-2">
                  <BookmarkCheck className="w-5 h-5 text-emerald-600" />
                  <span>Your Saved Recipes</span>
                </h2>
                {savedRecipes.length === 0 ? (
                  <p className={`text-xs py-6 text-center ${mutedText}`}>
                    No saved recipes yet. Click <strong>Save Recipe</strong> on any meal plan to keep it here!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedRecipes.map((sr) => (
                      <div key={sr.id} className={`p-4 rounded-2xl border space-y-2 ${subtleCardClass}`}>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-sm">{sr.title}</h3>
                          <button
                            type="button"
                            onClick={() => handleDeleteSaved(sr.id)}
                            className="text-slate-400 hover:text-red-500 p-1"
                            title="Remove recipe"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className={`text-[11px] capitalize ${mutedText}`}>
                          Goal: {sr.health_goal || 'general'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setAiRecipe(sr.recipe_json);
                            setActiveTab('meal');
                          }}
                          className="text-xs font-bold text-emerald-600 hover:underline"
                        >
                          Open Recipe →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'admin' && user.role === 'admin' && (
              <AdminPanel currentAdminId={user.id} isDark={isDark} />
            )}
          </div>

          {/* Right: Personalized Dr. Nkechi AI Chat */}
          <aside
            className={`lg:col-span-4 lg:sticky lg:top-20 rounded-3xl border shadow-lg flex flex-col h-[560px] overflow-hidden ${cardClass}`}
          >
            <div className={`px-4 py-3.5 border-b flex items-center justify-between gap-2 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-bold text-sm leading-tight">Dr. Nkechi (AI)</h2>
                  <p className="text-[10px] text-emerald-600 font-medium">
                    Welcome, {firstName}!
                  </p>
                </div>
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-semibold ${isDark ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                <Globe className="w-3 h-3 text-emerald-600" />
                <select
                  value={chatLanguage}
                  onChange={(e) => setChatLanguage(e.target.value)}
                  aria-label="Dr. Nkechi language"
                  className="bg-transparent focus:outline-none cursor-pointer"
                >
                  {CHAT_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang} className="text-slate-900">
                      {lang === 'Nigerian Pidgin' ? 'Pidgin' : lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : isDark
                        ? 'bg-slate-800 text-slate-100 rounded-bl-sm'
                        : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.sender === 'ai' ? renderFormattedMessage(msg.text) : <p>{msg.text}</p>}
                    <p
                      className={`text-[10px] mt-1 ${
                        msg.sender === 'user' ? 'text-emerald-100' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
              {isSendingChat && (
                <div className="flex justify-start">
                  <div className={`text-xs px-3.5 py-2 rounded-2xl flex items-center gap-2 ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                    <span>Dr. Nkechi is typing...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick-prompt chips */}
            {!limitReached && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => sendChatMessage(p)}
                    disabled={isSendingChat}
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-colors ${
                      isDark
                        ? 'bg-slate-800 border-slate-700 text-emerald-300 hover:border-emerald-500'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage(chatInput);
              }}
              className={`p-3 border-t space-y-1.5 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}
            >
              {limitReached ? (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1 text-center">
                  <p className="font-bold">Weekly limit reached (25/25)</p>
                  <p className="text-[11px]">
                    Upgrade your Dietly plan to unlock unlimited Dr. Nkechi chats.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      maxLength={600}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={`Ask anything, ${firstName}...`}
                      className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-emerald-600 ${
                        isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200'
                      }`}
                    />
                    <button
                      type="submit"
                      disabled={isSendingChat || !chatInput.trim()}
                      className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1 disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between px-1 text-[10px] text-slate-400">
                    <span>
                      {isAdmin ? 'Admin · Unlimited chats' : `${weeklyChatsUsed}/${WEEKLY_LIMIT} chats this week`}
                    </span>
                    <span className="font-mono">{chatInput.length}/600</span>
                  </div>
                </>
              )}
            </form>
          </aside>
        </div>
      </main>

      <ProfileModal
        isOpen={isProfileOpen}
        user={user}
        onClose={() => setIsProfileOpen(false)}
        onProfileUpdated={onProfileUpdated}
        onReplayTour={onReplayTour}
      />
    </div>
  );
};
