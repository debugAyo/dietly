import React, { useEffect, useState, useRef } from 'react';
import {
  X,
  Camera,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Shield,
  User as UserIcon,
  HeartPulse,
  MapPin,
  Phone,
  BookmarkCheck,
  MessageSquare,
  UtensilsCrossed,
} from 'lucide-react';
import { UserProfile, ActivityLevel } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface ProfileModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
  onProfileUpdated: (updated: UserProfile) => void;
  onReplayTour: () => void;
}

const ROLE_LABELS: Record<UserProfile['role'], string> = {
  user: 'Member',
  nutritionist: 'Nutritionist',
  admin: 'Admin',
};

const ALLERGY_OPTIONS = [
  'Peanuts',
  'Shellfish',
  'Dairy',
  'Gluten',
  'Eggs',
  'Soy',
  'Tree Nuts',
  'Sesame',
];

const NIGERIAN_LOCATIONS = [
  'Lagos',
  'Abuja (FCT)',
  'Port Harcourt',
  'Ibadan',
  'Kano',
  'Enugu',
  'Benin City',
  'Kaduna',
  'Diaspora / Other',
];

function computeBmi(heightCm?: string, weightKg?: string) {
  const h = Number(heightCm);
  const w = Number(weightKg);
  if (!h || !w || h <= 0 || w <= 0) return null;
  const meters = h / 100;
  const bmi = w / (meters * meters);
  let label = 'Healthy';
  let color = 'bg-emerald-100 text-emerald-800 border-emerald-200';
  if (bmi < 18.5) {
    label = 'Underweight';
    color = 'bg-sky-100 text-sky-800 border-sky-200';
  } else if (bmi >= 25 && bmi < 30) {
    label = 'Overweight';
    color = 'bg-amber-100 text-amber-800 border-amber-200';
  } else if (bmi >= 30) {
    label = 'Obese';
    color = 'bg-red-100 text-red-800 border-red-200';
  }
  return { value: bmi.toFixed(1), label, color };
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  user,
  onClose,
  onProfileUpdated,
  onReplayTour,
}) => {
  const [tab, setTab] = useState<'personal' | 'health'>('personal');
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username || '');
  const [bio, setBio] = useState(user.bio || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [location, setLocation] = useState(user.location || 'Lagos');
  const [age, setAge] = useState(user.age ? String(user.age) : '');
  const [heightCm, setHeightCm] = useState(user.heightCm ? String(user.heightCm) : '');
  const [weightKg, setWeightKg] = useState(user.weightKg ? String(user.weightKg) : '');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(user.activityLevel || 'moderate');
  const [householdSize, setHouseholdSize] = useState<string>(String(user.householdSize || 2));
  const [pantryItems, setPantryItems] = useState<string[]>(user.pantry || []);
  const [newPantryInput, setNewPantryInput] = useState('');
  const [healthGoal, setHealthGoal] = useState(user.healthGoals[0] || 'diabetes');
  const [dietaryPreference, setDietaryPreference] = useState(user.dietaryPreference || 'None');
  const [allergies, setAllergies] = useState<string[]>(user.allergies || []);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  const [savedCount, setSavedCount] = useState<number>(0);
  const [chatCount, setChatCount] = useState<number>(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen || !isSupabaseConfigured || !user.id) return;
    Promise.all([
      supabase
        .from('saved_recipes')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id),
      supabase
        .from('chat_messages')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id),
    ]).then(([recipesRes, chatsRes]) => {
      if (typeof recipesRes.count === 'number') setSavedCount(recipesRes.count);
      if (typeof chatsRes.count === 'number') setChatCount(chatsRes.count);
    });
  }, [isOpen, user.id]);

  if (!isOpen) return null;

  const initials = (name || user.email || 'U')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const bmi = computeBmi(heightCm, weightKg);

  const toggleAllergy = (item: string) => {
    setAllergies((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setSuccess('');

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, or WebP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Image must be smaller than 2 MB.');
      return;
    }
    if (!isSupabaseConfigured || !user.id) {
      setError('Supabase must be configured to upload a profile picture.');
      return;
    }

    setIsUploading(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
      const path = `${user.id}/avatar.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(path, file, { upsert: true });

      if (uploadError) {
        setError(
          uploadError.message.includes('Bucket not found')
            ? 'Run supabase/migration_v2_profile_onboarding.sql in Supabase SQL Editor first to create the avatars bucket.'
            : uploadError.message
        );
        return;
      }

      const { data: pubData } = supabase.storage.from('avatars').getPublicUrl(path);
      const cacheBustedUrl = `${pubData.publicUrl}?t=${Date.now()}`;

      await supabase
        .from('profiles')
        .update({ avatar_url: cacheBustedUrl, updated_at: new Date().toISOString() })
        .eq('id', user.id);

      setAvatarUrl(cacheBustedUrl);
      onProfileUpdated({ ...user, avatarUrl: cacheBustedUrl });
      setSuccess('Profile picture updated!');
    } catch (err: any) {
      setError(err?.message || 'Failed to upload image.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const cleanName = name.trim();
    const cleanUsername = username.trim().replace(/^@/, '');
    if (!cleanName) {
      setError('Full name cannot be empty.');
      return;
    }

    const parsedAge = age ? Number(age) : undefined;
    const parsedHeight = heightCm ? Number(heightCm) : undefined;
    const parsedWeight = weightKg ? Number(weightKg) : undefined;
    const parsedHousehold = Math.max(1, Math.min(20, Number(householdSize) || 2));

    setIsSaving(true);
    try {
      const surname = cleanName.split(/\s+/).slice(-1)[0] || cleanName;
      if (isSupabaseConfigured && user.id) {
        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            full_name: cleanName,
            surname,
            username: cleanUsername || null,
            bio: bio.trim() || null,
            phone: phone.trim() || null,
            location: location || null,
            age: parsedAge && !Number.isNaN(parsedAge) ? parsedAge : null,
            height_cm: parsedHeight && !Number.isNaN(parsedHeight) ? parsedHeight : null,
            weight_kg: parsedWeight && !Number.isNaN(parsedWeight) ? parsedWeight : null,
            activity_level: activityLevel,
            household_size: parsedHousehold,
            inventory: pantryItems,
            health_goal: healthGoal,
            dietary_preference: dietaryPreference,
            allergies,
            updated_at: new Date().toISOString(),
          })
          .eq('id', user.id);

        if (updateError) {
          setError(
            updateError.message.includes('column')
              ? 'Run supabase/migration_v3_profile_details.sql in Supabase SQL Editor to enable the new profile fields.'
              : updateError.message
          );
          return;
        }
      }

      onProfileUpdated({
        ...user,
        name: cleanName,
        surname,
        username: cleanUsername || undefined,
        bio: bio.trim() || undefined,
        phone: phone.trim() || undefined,
        location: location || undefined,
        age: parsedAge,
        heightCm: parsedHeight,
        weightKg: parsedWeight,
        activityLevel,
        householdSize: parsedHousehold,
        allergies,
        pantry: pantryItems,
        avatarUrl: avatarUrl || undefined,
        dietaryPreference,
        healthGoals: [healthGoal],
      });
      setSuccess('Profile saved!');
    } catch (err: any) {
      setError(err?.message || 'Could not save profile.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header + Avatar + Stats */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pb-5 border-b border-slate-100">
          <div className="relative shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={name}
                className="w-20 h-20 rounded-full object-cover border-2 border-emerald-200 shadow-md"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-emerald-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
                {initials}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              aria-label="Upload profile picture"
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-slate-900 hover:bg-emerald-600 text-white flex items-center justify-center shadow-md transition-colors disabled:opacity-60"
            >
              {isUploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Camera className="w-3.5 h-3.5" />
              )}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </div>

          <div className="text-center sm:text-left flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl font-extrabold text-slate-900 truncate">{name}</h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Shield className="w-3 h-3" />
                {ROLE_LABELS[user.role]}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {username ? `@${username.replace(/^@/, '')} · ` : ''}
              {user.email}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-3 mt-3 text-[11px] font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
                <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                {savedCount} Recipes
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                {chatCount} Chats
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
                <UtensilsCrossed className="w-3.5 h-3.5 text-emerald-600" />
                {user.pantry.length} Pantry
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl my-5">
          <button
            type="button"
            onClick={() => setTab('personal')}
            className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              tab === 'personal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>Personal Details</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('health')}
            className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              tab === 'health' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Health & Body</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          {tab === 'personal' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. ayomide_ng"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Bio / About Me
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  placeholder="Tell Dietly a bit about your lifestyle or favorite Nigerian dishes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Location / State
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm bg-white"
                  >
                    {NIGERIAN_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={120}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="28"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min={80}
                    max={250}
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    placeholder="175"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min={20}
                    max={300}
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    placeholder="72"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm"
                  />
                </div>
              </div>

              {bmi && (
                <div className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between ${bmi.color}`}>
                  <span>Estimated BMI</span>
                  <span className="font-mono text-sm">
                    {bmi.value} · {bmi.label}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Health Goal
                  </label>
                  <select
                    value={healthGoal}
                    onChange={(e) => setHealthGoal(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm bg-white"
                  >
                    <option value="diabetes">Blood Sugar</option>
                    <option value="weight">Weight Loss</option>
                    <option value="heart">Heart Health</option>
                    <option value="wellness">Wellness</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Preference
                  </label>
                  <select
                    value={dietaryPreference}
                    onChange={(e) => setDietaryPreference(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm bg-white"
                  >
                    <option value="None">None</option>
                    <option value="Low Sodium">Low Sodium</option>
                    <option value="High Protein">High Protein</option>
                    <option value="No Shellfish">No Shellfish</option>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Gluten-Free">Gluten-Free</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Activity Level
                  </label>
                  <select
                    value={activityLevel}
                    onChange={(e) => setActivityLevel(e.target.value as ActivityLevel)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 text-sm bg-white"
                  >
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Light</option>
                    <option value="moderate">Moderate</option>
                    <option value="active">Very Active</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  People You Cook For (Servings)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setHouseholdSize(String(n))}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        Number(householdSize) === n
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={householdSize}
                    onChange={(e) => setHouseholdSize(e.target.value)}
                    className="w-16 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  In-Stock Pantry Items
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newPantryInput}
                    onChange={(e) => setNewPantryInput(e.target.value)}
                    placeholder="Add e.g. Ogbono, Okra, Yam..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const v = newPantryInput.trim();
                      if (v && !pantryItems.includes(v)) {
                        setPantryItems((prev) => [...prev, v]);
                      }
                      setNewPantryInput('');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {pantryItems.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPantryItems((prev) => prev.filter((i) => i !== item))}
                      className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold hover:bg-red-50 hover:border-red-200 hover:text-red-700 transition-colors"
                    >
                      {item} ×
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Allergies / Foods to Avoid
                </label>
                <div className="flex flex-wrap gap-2">
                  {ALLERGY_OPTIONS.map((item) => {
                    const active = allergies.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAllergy(item)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                          active
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-red-300'
                        }`}
                      >
                        {active ? '✕ ' : '+ '}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isSaving ? 'Saving...' : 'Save Profile'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayTour();
              }}
              className="px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Replay Welcome</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
