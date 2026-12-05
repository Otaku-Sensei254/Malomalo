import { v4 as uuidv4 } from "uuid";
import { db } from "../db";
import { menuItems } from "../db/schema";

const MENU = [
  {
    category: "breakfast",
    items: [
      ["Swahili Hearty Breakfast", "1050"],
      ["Breakfast Sinia x3-4", "2300"],
      ["Mahamri", "80"],
      ["Mitai", "280"],
      ["Viazi Karai", "250"],
      ["Kebab", "200"],
      ["Katlesi", "180"],
      ["Veg Samosa pair", "150"],
    ],
  },
  {
    category: "mains",
    items: [
      ["Beef Pilau", "800"],
      ["Coconut Beans w/ Chapati", "650"],
      ["Chicken Biryani", "850"],
      ["Ugali x Nyama", "650"],
      ["Ugali x Coconut Fish", "1200"],
      ["Fish Curry & Rice", "1800"],
      ["Mshikaki & Masala Fries", "1430"],
    ],
  },
  {
    category: "sinia",
    items: [
      ["Main Course Sinia", "2500"],
      ["Mixed Platter Sinia", "5000"],
      ["BBQ Choma Love Sinia", "5000"],
      ["Coconut Fish Sinia", "2800"],
    ],
  },
  {
    category: "seafood",
    items: [
      ["Lobster Pasta", "3200"],
      ["Grilled Lobster", "2700"],
      ["Grilled Calamari", "2450"],
      ["Octopus Pasta", "2150"],
      ["Calamari Pasta", "2150"],
      ["Fried Calamari Rings", "2150"],
      ["Garlic Butter Prawns", "1950"],
      ["Prawn Pasta", "1650"],
    ],
  },
  {
    category: "bbq",
    items: [
      ["Lemon Tikka", "1010"],
      ["Chicken Mshikaki w/ Fries", "650"],
      ["Chicken Shawarma w/ Fries", "500"],
      ["BBQ Platter 4 pax", "5000"],
    ],
  },
  {
    category: "drinks",
    items: [
      ["Passion Mocktail", "350"],
      ["Mango Mocktail", "350"],
      ["Pina Colada", "350"],
      ["Chocolate Mocktail", "450"],
      ["Watermelon Mocktail", "350"],
      ["Orange Sunrise", "350"],
      ["Vanilla Mocktail", "450"],
      ["Pineapple Mocktail", "350"],
      ["Fresh Juices", "350"],
      ["Sangria NA", "0"],
      ["Classic Lemonade", "400"],
      ["Strawberry Lemonade", "400"],
      ["Melonade", "400"],
      ["Mixed Tea", "320"],
      ["Black Tea", "320"],
      ["Masala Tea", "320"],
      ["Lemon Tea", "320"],
      ["Arabian Tea", "250"],
      ["Flat White", "320"],
      ["Americano", "300"],
      ["Cafe Mocha", "450"],
      ["Chocolate Milkshake", "450"],
    ],
  },
  {
    category: "desserts",
    items: [
      ["Semiya", "250"],
      ["Chocolate Croissant", "320"],
      ["Fruits", "300"],
    ],
  },
  {
    category: "specials",
    items: [
      ["All-you-can-eat Swahili Buffet — Wed & Fri", "850"],
    ],
  },
];

async function main() {
  let sortOrder = 0;
  const rows = [];
  for (const { category, items } of MENU) {
    for (const [name, price] of items) {
      rows.push({
        id: uuidv4(),
        name,
        category,
        price: price,
        description: null,
        isAvailable: true,
        sortOrder: sortOrder++,
      });
    }
  }

  await db.delete(menuItems);
  await db.insert(menuItems).values(rows);
  console.log(`Seeded ${rows.length} menu items`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
