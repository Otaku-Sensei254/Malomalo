"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export interface MenuItemDTO {
  id: string;
  name: string;
  description: string | null;
  price: string;
  category: string;
  isAvailable: boolean;
}

const MENU_CARD_IMAGE =
  "https://imgs.search.brave.com/mUffHpYALyYkp2GXSHUPa23vYJNw2lN4qxcRkepqiNc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NjLzY1/LzRkL2NjNjU0ZDYy/OWU4Mzc2MzFlY2Qx/M2I0MjY1Y2NiOWM0/LmpwZw";

const CATEGORY_ORDER = [
  "breakfast",
  "mains",
  "sinia",
  "seafood",
  "bbq",
  "drinks",
  "desserts",
  "specials",
] as const;

const CATEGORY_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  mains: "Swahili Mains",
  sinia: "Sinia Platters",
  seafood: "Seafood",
  bbq: "Wood-Fired BBQ",
  drinks: "Drinks & Chai",
  desserts: "Desserts",
  specials: "Chef Specials",
};

export function MenuClient({ items }: { items: MenuItemDTO[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (onlyAvailable && !item.isAvailable) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !(item.description ?? "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, selectedCategory, query, onlyAvailable]);

  const activeCategories = useMemo(() => {
    return CATEGORY_ORDER.filter((cat) => filteredItems.some((i) => i.category === cat));
  }, [filteredItems]);

  return (
    <div className="space-y-12">
      {/* Glassmorphic Filter & Search Bar */}
      <div className="glass-light rounded-3xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-brown-dark/50 absolute left-4 top-1/2 -translate-y-1/2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pilau, sinia, mbuzi, mahamri..."
              aria-label="Search menu dishes"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/80 border border-brown/15 text-sm text-brown-dark placeholder:text-brown-dark/45 focus:outline-none focus:border-green"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyAvailable((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all self-start md:self-auto ${
              onlyAvailable
                ? "bg-green text-white border-green shadow-sm"
                : "bg-white/70 text-brown-dark border-brown/20 hover:bg-white"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                onlyAvailable ? "bg-emerald-300" : "bg-brown/40"
              }`}
            />
            Available Now Only
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              selectedCategory === "all"
                ? "bg-brown-dark text-cream shadow-md"
                : "bg-white/65 border border-brown/15 text-brown-dark hover:bg-white"
            }`}
          >
            All Courses
          </button>
          {CATEGORY_ORDER.map((cat) => {
            const count = items.filter((i) => i.category === cat).length;
            if (count === 0) return null;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-brown-dark text-cream shadow-md"
                    : "bg-white/65 border border-brown/15 text-brown-dark hover:bg-white"
                }`}
              >
                {CATEGORY_LABELS[cat]}{" "}
                <span className={active ? "text-gold" : "text-brown-dark/45"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Course Sections */}
      {activeCategories.length === 0 ? (
        <div className="glass-light rounded-3xl p-12 text-center space-y-3">
          <p className="serif text-2xl font-bold text-brown-dark italic">
            No matching dishes found
          </p>
          <p className="text-sm text-brown-dark/65">
            Try clearing your search or switching back to all courses.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
              setOnlyAvailable(false);
            }}
            className="mt-2 px-5 py-2.5 rounded-full bg-green text-white text-xs font-semibold hover:bg-green-dark transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {activeCategories.map((cat) => {
            const catItems = filteredItems.filter((i) => i.category === cat);
            return (
              <div key={cat} id={cat}>
                <div className="flex items-baseline justify-between border-b border-brown/20 pb-3 mb-6">
                  <h3 className="serif text-3xl font-bold text-brown-dark italic">
                    {CATEGORY_LABELS[cat]}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-widest text-brown-dark/50">
                    {catItems.length} {catItems.length === 1 ? "dish" : "dishes"}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-stagger-group>
                  {catItems.map((item) => (
                    <div
                      key={item.id}
                      data-stagger-item
                      className={`group glass-light rounded-3xl overflow-hidden card-hover flex flex-col justify-between ${
                        item.isAvailable ? "" : "opacity-55 grayscale"
                      }`}
                    >
                      <div>
                        <div className="relative h-44 overflow-hidden">
                          <img
                            src={MENU_CARD_IMAGE}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent" />

                          {item.isAvailable ? (
                            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-espresso/70 backdrop-blur-md border border-emerald-400/35 text-emerald-200 text-[11px] font-bold">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Available
                            </span>
                          ) : (
                            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-espresso/75 backdrop-blur-md border border-white/20 text-ivory/80 text-[11px] font-bold">
                              Sold Out
                            </span>
                          )}

                          <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-brown-dark text-xs font-bold shadow-sm">
                            KSh {Number(item.price).toLocaleString()}
                          </span>
                        </div>

                        <div className="p-6 pb-2">
                          <h4 className="serif text-xl font-bold text-brown-dark mb-2">
                            {item.name}
                          </h4>

                          {item.description && (
                            <p className="text-sm text-brown-dark/70 leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mx-6 mb-5 mt-4 pt-3 border-t border-brown/10 flex items-center justify-between">
                        <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-brown-dark/50">
                          {CATEGORY_LABELS[item.category] ?? item.category}
                        </span>
                        <Link
                          href="/book"
                          className="text-xs font-semibold text-green hover:text-green-dark hover:underline"
                        >
                          Reserve Table &rarr;
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Glovo Smoked Glass Banner */}
      <div className="glass-dark rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-cream">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-1">
            Order From Home
          </p>
          <h3 className="serif text-2xl font-bold italic">
            Craving Malo Malo delivered?
          </h3>
          <p className="text-sm text-ivory/75 mt-1">
            We partner exclusively with Glovo for Nairobi doorstep delivery — or
            visit us in Kilimani 24 hours a day.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="https://glovoapp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full gold-gradient text-espresso text-xs font-bold hover:brightness-105 transition-all"
          >
            Order on Glovo
          </a>
          <Link
            href="/book"
            className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-cream text-xs font-semibold hover:bg-white/20 transition-all"
          >
            Dine With Us
          </Link>
        </div>
      </div>
    </div>
  );
}
