import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";

const RESIDENT_CATS = [
  {
    name: "Maua",
    role: "Chief Mouser",
    bio: "Patrols the garden lanterns at dusk and inspects every arriving charcoal tray.",
    image:
      "https://images.unsplash.com/photo-1591441370273-01282c569d3e?q=80&w=700&auto=format&fit=crop",
  },
  {
    name: "Simba",
    role: "Ambience Officer",
    bio: "Basks on the warm timber terrace by day and supervises late-night nyama choma.",
    image:
      "https://images.unsplash.com/photo-1583511655458-59186a37189d?q=80&w=700&auto=format&fit=crop",
  },
  {
    name: "Zawadi",
    role: "Guest Greeter",
    bio: "Welcomes new tables under the acacia trees with a gentle purr and headbutt.",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=700&auto=format&fit=crop",
  },
];

export default function About() {
  return (
    <div className="relative">
      <PageHero
        eyebrow="Kilimani, Nairobi"
        title="Our Story"
        subtitle="Born from coastal Swahili recipes and Nairobi’s round-the-clock energy — wood fire, generous sinia platters, and warm hospitality 24 hours a day."
        imageUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Malo Malo BBQ restaurant ambience"
      />

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="24-Hour Kitchen"
          title="Always Lit, Always Simmering"
          subtitle="Breakfast at sunrise. Nyama choma at midnight. Our coals never go cold."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch" data-stagger-group>
          <div data-stagger-item className="lg:col-span-7 glass-light rounded-3xl p-8 sm:p-10 space-y-6">
            <div>
              <h3 className="serif text-2xl font-bold text-brown-dark mb-3">
                Built for Nairobi&rsquo;s Rhythm
              </h3>
              <p className="text-brown-dark/75 leading-relaxed">
                Kilimani doesn&rsquo;t sleep, and neither do we. Whether
                you&rsquo;re coming off a late shift, craving fresh mahamri and
                cardamom chai at 3 a.m., or gathering family for Sunday lunch,
                our kitchen and garden tables are ready.
              </p>
            </div>
            <div className="pt-5 border-t border-brown/15">
              <h3 className="serif text-2xl font-bold text-brown-dark mb-3">
                Real Wood-Fired BBQ
              </h3>
              <p className="text-brown-dark/75 leading-relaxed">
                Every cut of nyama choma is marinated in Swahili spices and
                grilled low and slow over natural wood coals — never rushed,
                always smoky, served hot with kachumbari.
              </p>
            </div>
          </div>

          <div data-stagger-item className="lg:col-span-5 grid gap-5">
            <div className="glass-dark rounded-3xl p-7 text-cream flex items-center gap-5">
              <div className="h-14 w-14 rounded-2xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Opening Hours
                </p>
                <p className="serif text-2xl font-bold italic text-cream mt-0.5">
                  Open 24 Hours
                </p>
                <p className="text-sm text-ivory/70">7 days a week · No last call</p>
              </div>
            </div>

            <div className="glass-light rounded-3xl p-7 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/60 border border-white">
                <p className="serif text-3xl font-bold text-brown-dark">8+</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-green mt-1">
                  Menu Courses
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/60 border border-white">
                <p className="serif text-3xl font-bold text-brown-dark">100%</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-green mt-1">
                  Wood-Coal Grill
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resident Cats Showcase */}
      <section className="section mesh-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Garden Crew"
            title="Meet the Resident Cats"
            subtitle="Part of what makes Malo Malo feel like home — our friendly garden companions."
          />

          <div className="grid md:grid-cols-3 gap-6" data-stagger-group>
            {RESIDENT_CATS.map((cat) => (
              <div
                key={cat.name}
                data-stagger-item
                className="glass-light rounded-3xl overflow-hidden card-hover flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={`${cat.name} — ${cat.role}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-espresso/70 backdrop-blur-md border border-gold/30 text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {cat.role}
                  </span>
                </div>
                <div className="p-6">
                  <h4 className="serif text-2xl font-bold text-brown-dark mb-1.5">
                    {cat.name}
                  </h4>
                  <p className="text-sm text-brown-dark/75 leading-relaxed">{cat.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us Map & Glass Info */}
      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Find the Garden"
          title="Visit Us in Kilimani"
          subtitle="Pull up a chair under the trees any time of day or night."
        />

        <div data-reveal="up" className="glass-light rounded-3xl p-5 sm:p-7 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 aspect-video rounded-2xl overflow-hidden border border-brown/15 shadow-inner bg-espresso/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.6!2d36.7872!3d-1.2834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMwJzQ0LjAiTiAzNsKwNDMnMTIuMiJF!5e0!3m2!1sen!2ske!4v1"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover"
              title="Malo Malo BBQ Location Map"
            />
          </div>

          <div className="lg:col-span-5 space-y-5 p-2">
            <div>
              <h3 className="serif text-3xl font-bold text-brown-dark italic">
                Malo Malo BBQ
              </h3>
              <p className="text-sm text-brown-dark/70 mt-1">
                Swahili Cuisine · Kilimani, Nairobi, Kenya
              </p>
            </div>

            <div className="space-y-3 text-sm text-brown-dark/80">
              <div className="flex items-center justify-between py-2.5 border-b border-brown/15">
                <span className="font-semibold text-brown-dark">Hours</span>
                <span>Open 24 hours, daily</span>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-brown/15">
                <span className="font-semibold text-brown-dark">Phone</span>
                <a href="tel:+254723207207" className="text-green font-semibold hover:underline">
                  +254 723 207 207
                </a>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-brown/15">
                <span className="font-semibold text-brown-dark">WhatsApp</span>
                <a
                  href="https://wa.me/254723207207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green font-semibold hover:underline"
                >
                  Chat directly &rarr;
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/book"
                className="flex-1 bg-green text-white text-center py-3 rounded-full font-semibold text-sm hover:bg-green-dark transition-colors shadow-md"
              >
                Book a Table
              </Link>
              <Link
                href="/contact"
                className="flex-1 border border-brown/35 bg-white/60 text-brown-dark text-center py-3 rounded-full font-semibold text-sm hover:bg-brown/10 transition-colors"
              >
                Contact Details
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
