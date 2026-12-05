"use client";

import { useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

interface GalleryPhoto {
  url: string;
  caption: string;
  category: "food" | "ambience" | "events" | "cats";
}

const GALLERY: GalleryPhoto[] = [
  { url: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop", caption: "Garden seating at dusk", category: "ambience" },
  { url: "https://images.unsplash.com/photo-1556228452-4d783d6291b9?q=80&w=1000&auto=format&fit=crop", caption: "Swahili seafood spread", category: "food" },
  { url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000&auto=format&fit=crop", caption: "Live music night", category: "events" },
  { url: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?q=80&w=1000&auto=format&fit=crop", caption: "Nyama choma platter", category: "food" },
  { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop", caption: "Interior ambience", category: "ambience" },
  { url: "https://images.unsplash.com/photo-1591441370273-01282c569d3e?q=80&w=1000&auto=format&fit=crop", caption: "Resident cat Maua", category: "cats" },
  { url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1000&auto=format&fit=crop", caption: "Coconut fish sinia", category: "food" },
  { url: "https://images.unsplash.com/photo-1543351676-9c18774f2942?q=80&w=1000&auto=format&fit=crop", caption: "Event setup", category: "events" },
  { url: "https://images.unsplash.com/photo-1583511655458-59186a37189d?q=80&w=1000&auto=format&fit=crop", caption: "Cat on the terrace", category: "cats" },
  { url: "https://images.unsplash.com/photo-1559339352-12d044a98564?q=80&w=1000&auto=format&fit=crop", caption: "Wood-fired BBQ grill", category: "food" },
  { url: "https://images.unsplash.com/photo-1511728781383-fb7fa0c4b9ae?q=80&w=1000&auto=format&fit=crop", caption: "Garden path", category: "ambience" },
  { url: "https://images.unsplash.com/photo-1536444113145-2bc06c930a3d?q=80&w=1000&auto=format&fit=crop", caption: "Evening gathering", category: "events" },
];

const CATEGORY_LABELS: Record<string, string> = {
  all: "All Moments",
  food: "Food & Grill",
  ambience: "Garden & Ambience",
  events: "Live Events",
  cats: "The Cats",
};

export default function Gallery() {
  const [filter, setFilter] = useState<string>("all");
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === "all") return GALLERY;
    return GALLERY.filter((img) => img.category === filter);
  }, [filter]);

  return (
    <div className="relative">
      <PageHero
        eyebrow="Visual Tasting"
        title="Gallery"
        subtitle="Smoke rising off the grill, leafy Kilimani evenings, live taarab nights, and our resident garden cats."
        imageUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Malo Malo BBQ Gallery"
      />

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Snapshots"
          title="Explore by Moment"
          subtitle="Select a category or tap any photo for a closer look."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(["all", "food", "ambience", "events", "cats"] as const).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-brown-dark text-cream shadow-md"
                    : "glass-light text-brown-dark hover:bg-white"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visiblePhotos.map((img, i) => (
            <button
              key={img.caption + i}
              type="button"
              onClick={() => setLightbox(img)}
              className="group relative h-60 sm:h-64 rounded-3xl overflow-hidden glass-light p-1.5 card-hover text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="relative w-full h-full rounded-[1.25rem] overflow-hidden">
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-espresso/65 backdrop-blur-md border border-gold/30 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {CATEGORY_LABELS[img.category]}
                </span>
                <p className="absolute bottom-3 left-3 right-3 text-sm text-cream font-medium">
                  {img.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[80] bg-espresso/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
        >
          <div
            className="glass-dark rounded-3xl max-w-3xl w-full overflow-hidden p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-2xl overflow-hidden max-h-[75vh]">
              <img
                src={lightbox.url}
                alt={lightbox.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-3 pb-1 text-cream">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">
                  {CATEGORY_LABELS[lightbox.category]}
                </p>
                <p className="serif text-xl font-bold italic">{lightbox.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-semibold hover:bg-gold hover:text-espresso transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
