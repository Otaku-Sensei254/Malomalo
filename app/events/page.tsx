import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { CateringForm } from "@/components/CateringForm";

const EXPERIENCES = [
  {
    tag: "Garden & Terrace",
    title: "Private Dining",
    body: "Reserve a leafy corner of the Kilimani garden or covered terrace for birthdays, family dinners, and bespoke sinia feasts.",
  },
  {
    tag: "M-Pesa Deposit",
    title: "Event Catering",
    body: "Full-service Swahili BBQ catering for weddings, corporate offsites, and milestone celebrations with seamless M-Pesa date booking.",
  },
  {
    tag: "Match Days",
    title: "Sports Lounge",
    body: "Catch live fixtures on big screens with chilled drinks, smoky mbuzi choma, and zero closing time.",
  },
];

export default function Events() {
  return (
    <div className="relative">
      <PageHero
        eyebrow="Gatherings & Live Music"
        title="Events & Catering"
        subtitle="Private garden dining, bespoke Swahili catering, match nights in our lounge, and live Taarab & Afro-fusion sessions."
        imageUrl="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Live music and dining at Malo Malo BBQ"
      />

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Ways to Celebrate"
          title="Private Dining & Lounge"
          subtitle="From intimate candlelit tables to 200-guest BBQ spreads."
        />

        <div className="grid md:grid-cols-3 gap-6" data-stagger-group>
          {EXPERIENCES.map((ev) => (
            <div key={ev.title} data-stagger-item className="glass-light rounded-3xl p-7 card-hover">
              <span className="inline-block px-3 py-1 rounded-full bg-green/12 border border-green/25 text-green text-[11px] font-bold uppercase tracking-wider mb-4">
                {ev.tag}
              </span>
              <h3 className="serif text-2xl font-bold text-brown-dark mb-2.5">
                {ev.title}
              </h3>
              <p className="text-sm text-brown-dark/75 leading-relaxed">{ev.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rhythm & Spice Smoked Glass Spotlight */}
      <section className="section mesh-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-reveal="up" className="glass-dark rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="space-y-4 max-w-xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-[11px] font-semibold uppercase tracking-[0.18em]">
                1st &amp; Last Saturday · From 7 PM
              </span>
              <h2 className="serif text-3xl sm:text-4xl font-bold italic text-cream">
                Rhythm &amp; Spice Live Music
              </h2>
              <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                Unwind under the garden lanterns with live Swahili taarab and
                Afro-fusion sets. Pair the music with wood-fired platters and
                spiced mocktails late into the night.
              </p>
            </div>
            <div className="glass-dark rounded-2xl p-6 text-center shrink-0 w-full md:w-56">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Next Sessions
              </p>
              <p className="serif text-2xl font-bold italic text-cream mt-1">
                1st &amp; Last Sat
              </p>
              <p className="text-xs text-ivory/70 mt-1">Doors always open · 7 PM+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Inquiry Form */}
      <section className="section mesh-warm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Book Catering"
            title="Catering Inquiry"
            subtitle="Tell us about your occasion and we’ll craft a custom Swahili BBQ menu."
          />
          <CateringForm />
        </div>
      </section>
    </div>
  );
}
