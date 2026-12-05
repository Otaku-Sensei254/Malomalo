"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { getMenuByCategory, CATEGORY_ORDER, CATEGORY_LABELS, type MenuItem } from "@/data/menu";

export default function Menu() {
  const [activeTab, setActiveTab] = useState<string>("breakfast");
  const grouped = getMenuByCategory();

  return (
    <div className="relative">
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-brown/10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000&auto=format&fit=crop"
            alt="Garden BBQ seating"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,163,115,0.22),transparent_50%)]" />
        </div>
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold text-brown text-xs font-bold tracking-wider uppercase mb-6">
            Fresh from the kitchen
          </span>
          <h1 className="serif text-4xl md:text-5xl font-bold text-cream mb-4 italic">The Menu</h1>
          <p className="text-lg text-ivory/90 mb-8 max-w-xl mx-auto leading-relaxed">
            Wood-fired Swahili classics, seafood, and sinia platters served all
            day, every day.
          </p>
        </div>
      </section>

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Browse by Category" subtitle="Tap a tab to jump to a section." />
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveTab(cat);
                const el = document.getElementById(cat);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                activeTab === cat
                  ? "bg-brown text-cream border-brown"
                  : "border-brown/30 text-brown hover:bg-brown hover:text-cream"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className="space-y-16">
          {CATEGORY_ORDER.map((cat) => {
            const catItems = grouped[cat];
            if (!catItems || catItems.length === 0) return null;
            return (
              <div key={cat} id={cat}>
                <h3
                  className="serif text-3xl font-bold text-brown mb-6 italic border-b border-brown/20 pb-2"
                >
                  {CATEGORY_LABELS[cat]}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {catItems.map((item) => (
                    <div
                      key={item.id}
                      className={`bg-white p-5 rounded-xl border border-brown/20 card-hover ${
                        item.isAvailable ? "" : "opacity-50 grayscale"
                      }`}
                    >
                      {item.isAvailable ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green/10 text-green text-xs font-bold mb-3">
                          Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brown/10 text-brown text-xs font-bold mb-3">
                          Unavailable
                        </span>
                      )}
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="serif text-lg font-bold text-brown">{item.name}</h4>
                        <span className="text-lg font-bold text-gold">KSh {item.price.toLocaleString()}</span>
                      </div>
                      {item.description && (
                        <p className="text-sm text-brown/70 leading-relaxed mb-3">{item.description}</p>
                      )}
                      <div className="flex items-center justify-between pt-3 border-t border-brown/10">
                        <span className="text-xs text-brown/50 uppercase tracking-wider font-semibold">
                          {item.category}
                        </span>
                        <Link
                          href="/book"
                          className="text-xs font-semibold text-green hover:underline"
                        >
                          Book
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-brown/60 mb-2">
            Craving delivery? We partner with{" "}
            <a href="#" className="text-gold font-semibold hover:underline">
              Glovo
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
