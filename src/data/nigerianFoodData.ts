import { Ingredient, Recipe } from '../types';

export const NIGERIAN_INGREDIENTS: Ingredient[] = [
  // Proteins
  { id: 'titus_fish', name: 'Titus Fish (Mackerel)', category: 'Proteins', icon: '🐟' },
  { id: 'catfish', name: 'Fresh Catfish', category: 'Proteins', icon: '🐟' },
  { id: 'pomo', name: 'Kpomo (Cow skin - lean)', category: 'Proteins', icon: '🥩' },
  { id: 'chicken', name: 'Local Chicken (Free-range)', category: 'Proteins', icon: '🍗' },
  { id: 'beef', name: 'Lean Beef', category: 'Proteins', icon: '🥩' },
  { id: 'stockfish', name: 'Stockfish (Okporoko)', category: 'Proteins', icon: '🐟' },
  { id: 'smoked_fish', name: 'Smoked Catfish / Eja Kiko', category: 'Proteins', icon: '🐟' },
  { id: 'crayfish', name: 'Ground Crayfish', category: 'Proteins', icon: '🦐' },

  // Veggies & Herbs
  { id: 'ugu', name: 'Ugu (Fluted Pumpkin Leaves)', category: 'Veggies & Herbs', icon: '🥬' },
  { id: 'efo', name: 'Efo Tete (Spinach)', category: 'Veggies & Herbs', icon: '🥬' },
  { id: 'bitterleaf', name: 'Bitter Leaf (Onugbu)', category: 'Veggies & Herbs', icon: '🌿' },
  { id: 'scent_leaf', name: 'Scent Leaf (Nchanwu)', category: 'Veggies & Herbs', icon: '🌿' },
  { id: 'garden_egg', name: 'Garden Egg & Leaves', category: 'Veggies & Herbs', icon: '🍆' },
  { id: 'okra', name: 'Fresh Okra', category: 'Veggies & Herbs', icon: '🥒' },
  { id: 'atarodo', name: 'Atarodo (Scotch Bonnet Pepper)', category: 'Veggies & Herbs', icon: '🌶️' },
  { id: 'tatashe', name: 'Tatashe (Red Bell Pepper)', category: 'Veggies & Herbs', icon: '🫑' },
  { id: 'onion', name: 'Red Onions', category: 'Veggies & Herbs', icon: '🧅' },
  { id: 'ginger_garlic', name: 'Ginger & Garlic', category: 'Veggies & Herbs', icon: '🧄' },

  // Carbs & Tubers
  { id: 'brown_rice', name: 'Nigerian Brown Rice (Ofada/Local)', category: 'Carbs & Tubers', icon: '🌾' },
  { id: 'yam', name: 'Puna Yam', category: 'Carbs & Tubers', icon: '🥔' },
  { id: 'plantain', name: 'Unripe Plantain', category: 'Carbs & Tubers', icon: '🍌' },
  { id: 'sweet_potato', name: 'Sweet Potato', category: 'Carbs & Tubers', icon: '🍠' },
  { id: 'garri', name: 'White / Yellow Garri', category: 'Carbs & Tubers', icon: '🥣' },
  { id: 'acha', name: 'Acha (Fonio / Hungry Rice)', category: 'Carbs & Tubers', icon: '🌾' },

  // Legumes & Nuts
  { id: 'brown_beans', name: 'Oloyin Beans (Honey Beans)', category: 'Legumes & Nuts', icon: '🫘' },
  { id: 'melon_seeds', name: 'Egusi (Melon Seeds)', category: 'Legumes & Nuts', icon: '🌰' },
  { id: 'peanut', name: 'Groundnuts (Peanuts)', category: 'Legumes & Nuts', icon: '🥜' },

  // Oils & Condiments
  { id: 'palm_oil', name: 'Unrefined Red Palm Oil', category: 'Oils & Condiments', icon: '🫗' },
  { id: 'locust_beans', name: 'Iru (Fermented Locust Beans)', category: 'Oils & Condiments', icon: '🧆' },
  { id: 'ogiri', name: 'Ogiri', category: 'Oils & Condiments', icon: '🧆' }
];

export const HEALTH_GOALS = [
  { id: 'diabetes', name: 'Blood Sugar & Diabetes Support', icon: '📉', description: 'Low glycemic index meals rich in fiber and healthy fats.' },
  { id: 'weight', name: 'Weight Management & Metabolism', icon: '⚖️', description: 'Portion-controlled, high-protein traditional meals.' },
  { id: 'heart', name: 'Heart Health & Blood Pressure', icon: '❤️', description: 'Low sodium, omega-3 rich fish and antioxidant greens.' },
  { id: 'immunity', name: 'Energy & Immune Boosting', icon: '⚡', description: 'Loaded with ginger, garlic, scent leaf, and vitamin C.' },
  { id: 'digestion', name: 'Digestive & Gut Health', icon: '🌿', description: 'High fiber beans, unripe plantain, and fermented condiments.' }
];

export const CURATED_RECIPES: Recipe[] = [
  {
    id: 'rec_1',
    title: 'Ugu & Fish Pepper Soup',
    description: 'A deeply restorative, spicy broth loaded with omega-3 rich Titus fish, scent leaves, and fresh Ugu leaves. Ideal for immune boosting and warming digestion.',
    prepTime: '15 mins',
    cookTime: '25 mins',
    calories: 320,
    healthScore: 98,
    traditionalUnitNote: '1 medium Titus fish, 2 tablespoons ground crayfish, 4 fresh scent leaves',
    ingredients: [
      { name: 'Titus Fish (Mackerel)', amount: '2 cutlets', category: 'Proteins' },
      { name: 'Ugu (Pumpkin Leaves)', amount: '1 handful (chopped)', category: 'Veggies & Herbs' },
      { name: 'Scent Leaf', amount: '4 leaves', category: 'Veggies & Herbs' },
      { name: 'Atarodo (Scotch Bonnet)', amount: '2 pieces (minced)', category: 'Veggies & Herbs' },
      { name: 'Ginger & Garlic', amount: '1 tablespoon paste', category: 'Veggies & Herbs' },
      { name: 'Ground Crayfish', amount: '2 cooking spoons', category: 'Proteins' },
      { name: 'Pepper Soup Spices', amount: '1 tablespoon', category: 'Oils & Condiments' }
    ],
    steps: [
      'Wash the Titus fish cutlets thoroughly with lemon or warm salt water.',
      'In a medium pot, add 3 cups of water, minced onions, ginger, garlic, pepper soup spices, and crayfish. Bring to a boil for 10 minutes.',
      'Add the Titus fish and let simmer gently on medium heat for 10 minutes until cooked through.',
      'Stir in the chopped Ugu and shredded scent leaves. Simmer for another 2 minutes to preserve vibrant antioxidants and nutrients.',
      'Serve hot in a traditional clay bowl.'
    ],
    healthBenefits: [
      'High in Omega-3 fatty acids for cardiovascular health.',
      'Antioxidant-rich scent leaves help reduce systemic inflammation.',
      'Low glycemic index suitable for blood sugar management.'
    ],
    healthGoal: 'immunity'
  },
  {
    id: 'rec_2',
    title: 'Ofada Rice with Ayamase & Lean Pomo',
    description: 'Locally unpolished Ofada brown rice paired with designer green pepper stew (Ayamase) made with unrefined palm oil, fermented iru, and lean pomo.',
    prepTime: '20 mins',
    cookTime: '40 mins',
    calories: 480,
    healthScore: 92,
    traditionalUnitNote: '2 Derica cups of Ofada rice, 1 cooking spoon bleached palm oil',
    ingredients: [
      { name: 'Nigerian Brown Rice (Ofada)', amount: '1.5 cups', category: 'Carbs & Tubers' },
      { name: 'Tatashe (Green Bell Peppers)', amount: '5 large pieces', category: 'Veggies & Herbs' },
      { name: 'Atarodo (Scotch Bonnet)', amount: '4 pieces', category: 'Veggies & Herbs' },
      { name: 'Unrefined Red Palm Oil', amount: '1.5 cooking spoons', category: 'Oils & Condiments' },
      { name: 'Locust Beans (Iru)', amount: '2 tablespoons', category: 'Oils & Condiments' },
      { name: 'Kpomo (Cow skin - lean)', amount: '100g diced', category: 'Proteins' },
      { name: 'Bleached Stockfish', amount: '50g shredded', category: 'Proteins' }
    ],
    steps: [
      'Pick and wash Ofada rice multiple times in warm water. Boil with 3 cups of water until tender yet firm.',
      'Blend green tatashe and atarodo coarsely. Boil the pepper puree in a pot until excess water dries out.',
      'In a separate pot, heat palm oil until bleached clear. Allow to cool slightly, then add chopped onions and fermented Iru.',
      'Add the boiled pepper mix, diced lean pomo, and shredded stockfish. Fry on medium heat for 15 minutes until oil floats to the top.',
      'Serve the fragrant Ayamase sauce over the steaming Ofada rice.'
    ],
    healthBenefits: [
      'Unpolished Ofada rice provides high dietary fiber and slows glucose absorption.',
      'Fermented locust beans (Iru) support gut microbiome diversity.',
      'Unrefined red palm oil is rich in natural Vitamin E (tocotrienols).'
    ],
    healthGoal: 'diabetes'
  },
  {
    id: 'rec_3',
    title: 'Unripe Plantain Porridge with Efo & Smoked Fish',
    description: 'A comforting, mineral-dense pot of green plantain chunks simmered with crayfish, smoked catfish, and tender spinach greens.',
    prepTime: '15 mins',
    cookTime: '30 mins',
    calories: 390,
    healthScore: 95,
    traditionalUnitNote: '3 fingers green plantain, 1 smoked fish head',
    ingredients: [
      { name: 'Unripe Plantain', amount: '3 fingers (peeled and diced)', category: 'Carbs & Tubers' },
      { name: 'Smoked Catfish', amount: '1 medium piece', category: 'Proteins' },
      { name: 'Ground Crayfish', amount: '3 cooking spoons', category: 'Proteins' },
      { name: 'Efo Tete (Spinach)', amount: '2 cups chopped', category: 'Veggies & Herbs' },
      { name: 'Red Onions & Atarodo', amount: 'To taste', category: 'Veggies & Herbs' },
      { name: 'Palm Oil', amount: '1 cooking spoon', category: 'Oils & Condiments' }
    ],
    steps: [
      'Peel and dice unripe plantains into bite-sized cubes.',
      'In a pot, add the plantains, chopped onions, pepper, smoked fish, crayfish, and 2 cups of water. Season with salt and seasoning cubes.',
      'Cover and cook on medium heat for 20 minutes until the plantain cubes are fork-tender.',
      'Mash a few plantain cubes gently to thicken the broth naturally.',
      'Stir in fresh spinach greens and 1 cooking spoon of unrefined palm oil. Simmer for 3 minutes before serving.'
    ],
    healthBenefits: [
      'Resistant starch in unripe plantain supports insulin sensitivity.',
      'High potassium content helps regulate blood pressure.',
      'Rich in iron and calcium from spinach and smoked fish.'
    ],
    healthGoal: 'weight'
  }
];
