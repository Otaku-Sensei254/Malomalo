export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description?: string | null;
  isAvailable: boolean;
  sortOrder: number;
};

const MENU: MenuItem[] = [
  // Breakfast
  { id: "m1", name: "Swahili Hearty Breakfast", category: "breakfast", price: 1050, isAvailable: true, sortOrder: 0 },
  { id: "m2", name: "Breakfast Sinia x3-4", category: "breakfast", price: 2300, isAvailable: true, sortOrder: 1 },
  { id: "m3", name: "Mahamri", category: "breakfast", price: 80, isAvailable: true, sortOrder: 2 },
  { id: "m4", name: "Mitai", category: "breakfast", price: 280, isAvailable: true, sortOrder: 3 },
  { id: "m5", name: "Viazi Karai", category: "breakfast", price: 250, isAvailable: true, sortOrder: 4 },
  { id: "m6", name: "Kebab", category: "breakfast", price: 200, isAvailable: true, sortOrder: 5 },
  { id: "m7", name: "Katlesi", category: "breakfast", price: 180, isAvailable: true, sortOrder: 6 },
  { id: "m8", name: "Veg Samosa pair", category: "breakfast", price: 150, isAvailable: true, sortOrder: 7 },
  // Mains
  { id: "m9", name: "Beef Pilau", category: "mains", price: 800, isAvailable: true, sortOrder: 0 },
  { id: "m10", name: "Coconut Beans w/ Chapati", category: "mains", price: 650, isAvailable: true, sortOrder: 1 },
  { id: "m11", name: "Chicken Biryani", category: "mains", price: 850, isAvailable: true, sortOrder: 2 },
  { id: "m12", name: "Ugali x Nyama", category: "mains", price: 650, isAvailable: true, sortOrder: 3 },
  { id: "m13", name: "Ugali x Coconut Fish", category: "mains", price: 1200, isAvailable: true, sortOrder: 4 },
  { id: "m14", name: "Fish Curry & Rice", category: "mains", price: 1800, isAvailable: true, sortOrder: 5 },
  { id: "m15", name: "Mshikaki & Masala Fries", category: "mains", price: 1430, isAvailable: true, sortOrder: 6 },
  // Sinia
  { id: "m16", name: "Main Course Sinia", category: "sinia", price: 2500, isAvailable: true, sortOrder: 0 },
  { id: "m17", name: "Mixed Platter Sinia", category: "sinia", price: 5000, isAvailable: true, sortOrder: 1 },
  { id: "m18", name: "BBQ Choma Love Sinia", category: "sinia", price: 5000, isAvailable: true, sortOrder: 2 },
  { id: "m19", name: "Coconut Fish Sinia", category: "sinia", price: 2800, isAvailable: true, sortOrder: 3 },
  // Seafood
  { id: "m20", name: "Lobster Pasta", category: "seafood", price: 3200, isAvailable: true, sortOrder: 0 },
  { id: "m21", name: "Grilled Lobster", category: "seafood", price: 2700, isAvailable: true, sortOrder: 1 },
  { id: "m22", name: "Grilled Calamari", category: "seafood", price: 2450, isAvailable: true, sortOrder: 2 },
  { id: "m23", name: "Octopus Pasta", category: "seafood", price: 2150, isAvailable: true, sortOrder: 3 },
  { id: "m24", name: "Calamari Pasta", category: "seafood", price: 2150, isAvailable: true, sortOrder: 4 },
  { id: "m25", name: "Fried Calamari Rings", category: "seafood", price: 2150, isAvailable: true, sortOrder: 5 },
  { id: "m26", name: "Garlic Butter Prawns", category: "seafood", price: 1950, isAvailable: true, sortOrder: 6 },
  { id: "m27", name: "Prawn Pasta", category: "seafood", price: 1650, isAvailable: true, sortOrder: 7 },
  // BBQ
  { id: "m28", name: "Lemon Tikka", category: "bbq", price: 1010, isAvailable: true, sortOrder: 0 },
  { id: "m29", name: "Chicken Mshikaki w/ Fries", category: "bbq", price: 650, isAvailable: true, sortOrder: 1 },
  { id: "m30", name: "Chicken Shawarma w/ Fries", category: "bbq", price: 500, isAvailable: true, sortOrder: 2 },
  { id: "m31", name: "BBQ Platter 4 pax", category: "bbq", price: 5000, isAvailable: true, sortOrder: 3 },
  // Drinks
  { id: "m32", name: "Passion Mocktail", category: "drinks", price: 350, isAvailable: true, sortOrder: 0 },
  { id: "m33", name: "Mango Mocktail", category: "drinks", price: 350, isAvailable: true, sortOrder: 1 },
  { id: "m34", name: "Pina Colada", category: "drinks", price: 350, isAvailable: true, sortOrder: 2 },
  { id: "m35", name: "Chocolate Mocktail", category: "drinks", price: 450, isAvailable: true, sortOrder: 3 },
  { id: "m36", name: "Watermelon Mocktail", category: "drinks", price: 350, isAvailable: true, sortOrder: 4 },
  { id: "m37", name: "Orange Sunrise", category: "drinks", price: 350, isAvailable: true, sortOrder: 5 },
  { id: "m38", name: "Vanilla Mocktail", category: "drinks", price: 450, isAvailable: true, sortOrder: 6 },
  { id: "m39", name: "Pineapple Mocktail", category: "drinks", price: 350, isAvailable: true, sortOrder: 7 },
  { id: "m40", name: "Fresh Juices", category: "drinks", price: 350, isAvailable: true, sortOrder: 8 },
  { id: "m41", name: "Sangria NA", category: "drinks", price: 0, isAvailable: true, sortOrder: 9 },
  { id: "m42", name: "Classic Lemonade", category: "drinks", price: 400, isAvailable: true, sortOrder: 10 },
  { id: "m43", name: "Strawberry Lemonade", category: "drinks", price: 400, isAvailable: true, sortOrder: 11 },
  { id: "m44", name: "Melonade", category: "drinks", price: 400, isAvailable: true, sortOrder: 12 },
  { id: "m45", name: "Mixed Tea", category: "drinks", price: 320, isAvailable: true, sortOrder: 13 },
  { id: "m46", name: "Black Tea", category: "drinks", price: 320, isAvailable: true, sortOrder: 14 },
  { id: "m47", name: "Masala Tea", category: "drinks", price: 320, isAvailable: true, sortOrder: 15 },
  { id: "m48", name: "Lemon Tea", category: "drinks", price: 320, isAvailable: true, sortOrder: 16 },
  { id: "m49", name: "Arabian Tea", category: "drinks", price: 250, isAvailable: true, sortOrder: 17 },
  { id: "m50", name: "Flat White", category: "drinks", price: 320, isAvailable: true, sortOrder: 18 },
  { id: "m51", name: "Americano", category: "drinks", price: 300, isAvailable: true, sortOrder: 19 },
  { id: "m52", name: "Cafe Mocha", category: "drinks", price: 450, isAvailable: true, sortOrder: 20 },
  { id: "m53", name: "Chocolate Milkshake", category: "drinks", price: 450, isAvailable: true, sortOrder: 21 },
  // Desserts
  { id: "m54", name: "Semiya", category: "desserts", price: 250, isAvailable: true, sortOrder: 0 },
  { id: "m55", name: "Chocolate Croissant", category: "desserts", price: 320, isAvailable: true, sortOrder: 1 },
  { id: "m56", name: "Fruits", category: "desserts", price: 300, isAvailable: true, sortOrder: 2 },
  // Specials
  { id: "m57", name: "All-you-can-eat Swahili Buffet — Wed & Fri", category: "specials", price: 850, isAvailable: true, sortOrder: 0 },
];

export const CATEGORY_ORDER = [
  "breakfast",
  "mains",
  "sinia",
  "seafood",
  "bbq",
  "drinks",
  "desserts",
  "specials",
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  mains: "Mains",
  sinia: "Sinia Platters",
  seafood: "Seafood",
  bbq: "BBQ",
  drinks: "Drinks",
  desserts: "Desserts",
  specials: "Specials",
};

export function getMenu() {
  return MENU;
}

export function getMenuByCategory() {
  const grouped: Record<string, MenuItem[]> = {};
  for (const cat of CATEGORY_ORDER) {
    grouped[cat] = MENU.filter((i) => i.category === cat).sort((a, b) => a.sortOrder - b.sortOrder);
  }
  return grouped;
}
