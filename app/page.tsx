import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";

const SIGNATURE_PLATES = [
  {
    name: "Swahili Hearty Breakfast",
    price: "KSh 1,050",
    cat: "Breakfast · Served 24H",
    desc: "Warm mahamri, spiced mbaazi in coconut cream, eggs & Kenyan masala chai.",
    image:
      "https://imgs.search.brave.com/0bVTpQDjv2IG9NViFDDSIKKp_0tQIJ9yFOzYEWC_dlo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vd3d3LnNj/cmFwYm9va2pvdXJu/ZXlzLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvMjAxNy8wNC82/NzQ2LUNvcHkuanBn/P3Jlc2l6ZT0xMDAw/LDY2Nw",
  },
  {
    name: "Coastal Beef Pilau",
    price: "KSh 800",
    cat: "Swahili Mains",
    desc: "Slow-braised beef folded into fragrant cardamom, cumin & cinnamon basmati rice.",
    image:
      "https://imgs.search.brave.com/E8l5XI5Alar4yPqTxVuDhJA-J8peNF7ol1efeM6TYyU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aG9tZWNvb2tlZGJs/aXNzLmJsb2cvd3At/Y29udGVudC91cGxv/YWRzLzIwMjYvMDIv/bDNyaWRhLTIwMjYt/MDItMDFUMjA0OTM1/LjQwNC0xLXNjYWxl/ZC5qcGc",
  },
  {
    name: "Coconut Fish Sinia",
    price: "KSh 2,800",
    cat: "Communal Sinia",
    desc: "Whole coastal fish simmered in rich coconut tamarind gravy for the whole table.",
    image:
      "https://imgs.search.brave.com/68fcb44nqL5bQeoO4r8E_CEVMQ9wYyWXPXDqLgNy1BQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Z29nb2dvZ291cm1l/dC5jb20vd3At/Y29udGVudC91cGxv/YWRz/LzIwMTYvMDMvQ29j/b251dC1GcmllZC1G/aXNoLTUuanBn",
  },
  {
    name: "Wood-Fired BBQ Platter",
    price: "KSh 5,000",
    cat: "Grill · 4 Pax",
    desc: "Smoked mbuzi choma, marinated chicken skewers, kachumbari & grilled plantains.",
    image:
      "https://imgs.search.brave.com/mUffHpYALyYkp2GXSHUPa23vYJNw2lN4qxcRkepqiNc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NjLzY1/LzRkL2NjNjU0ZDYy/OWU4Mzc2MzFlY2Qx/M2I0MjY1Y2NiOWM0/LmpwZw",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      {/* Full-bleed Atmospheric Restaurant Hero */}
      <section className="relative min-h-[94vh] flex flex-col justify-center overflow-hidden bg-espresso pt-28 pb-14">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000&auto=format&fit=crop"
            alt="Wood-fired BBQ platter at Malo Malo Kilimani"
            data-parallax
            className="w-full h-full object-cover opacity-55 scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/50 to-espresso" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(224,159,90,0.22),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(63,110,78,0.2),transparent_50%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Hero Editorial Glass Card */}
            <div className="lg:col-span-8 glass-dark rounded-3xl p-7 sm:p-11 md:p-14">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-gold/35 text-gold text-xs font-semibold tracking-[0.16em] uppercase mb-6">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open 24 Hours · Kilimani, Nairobi
              </div>

              <h1 className="serif text-4xl sm:text-5xl md:text-7xl font-bold text-cream leading-[1.05] tracking-tight mb-6">
                Wood-Fired <span className="italic text-gold">Swahili Soul</span>, Day &amp; Night.
              </h1>

              <p className="text-base sm:text-lg text-ivory/80 max-w-2xl leading-relaxed mb-8">
                Slow-smoked nyama choma, coastal coconut sinia platters, and warm
                mahamri served beneath old garden trees — accompanied by Swahili
                décor and our beloved resident cats.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  href="/book"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full gold-gradient text-espresso px-7 font-bold text-sm shadow-[0_10px_28px_rgba(212,163,115,0.35)] hover:brightness-105 hover:-translate-y-0.5 transition-all"
                >
                  Reserve a Table
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-cream px-7 font-semibold text-sm hover:bg-white/20 transition-all"
                >
                  Explore the Menu
                </Link>
              </div>
            </div>

            {/* Right Floating Glass Tasting & Hours Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="glass-dark rounded-3xl p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">
                      Tonight&rsquo;s Grill
                    </p>
                    <p className="serif text-xl font-bold text-cream italic mt-0.5">
                      Live Charcoal Pit
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-green/30 border border-green/50 text-emerald-200 text-xs font-semibold">
                    Fired Up
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-baseline text-ivory/85">
                    <span>Mbuzi Choma (1 kg)</span>
                    <span className="font-semibold text-gold">KSh 2,200</span>
                  </div>
                  <div className="flex justify-between items-baseline text-ivory/85">
                    <span>Coconut Fish Sinia</span>
                    <span className="font-semibold text-gold">KSh 2,800</span>
                  </div>
                  <div className="flex justify-between items-baseline text-ivory/85">
                    <span>Mahamri &amp; Chai</span>
                    <span className="font-semibold text-gold">24H</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gold/20 flex items-center justify-between text-xs text-ivory/70">
                  <span>Kilimani, Nairobi</span>
                  <a
                    href="https://wa.me/254723207207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-semibold hover:underline"
                  >
                    WhatsApp Concierge &rarr;
                  </a>
                </div>
              </div>

              <div className="glass-dark rounded-2xl px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gold uppercase tracking-wider">
                    Rhythm &amp; Spice
                  </p>
                  <p className="text-sm text-cream font-medium">
                    Live Taarab &amp; Afro-Fusion · 1st &amp; Last Sat
                  </p>
                </div>
                <Link
                  href="/events"
                  className="shrink-0 h-9 w-9 rounded-full bg-white/10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-espresso transition-colors"
                  aria-label="View Events"
                >
                  &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Glass Pillar Bar */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3" data-stagger-group>
            {[
              { title: "24/7 Kitchen", desc: "Dawn chai to 3 a.m. grill" },
              { title: "Real Wood Coals", desc: "Authentic coastal smoke" },
              { title: "Garden & Cats", desc: "Maua, Simba & Zawadi" },
              { title: "Events & M-Pesa", desc: "Weddings & private dining" },
            ].map((pillar) => (
              <div
                key={pillar.title}
                data-stagger-item
                className="glass-dark rounded-2xl px-4 py-3.5 flex flex-col justify-center"
              >
                <p className="text-xs font-bold text-gold uppercase tracking-wider">
                  {pillar.title}
                </p>
                <p className="text-xs sm:text-sm text-ivory/75 mt-0.5">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Malo Malo — Frosted Light Glass Bento */}
      <section className="section mesh-warm relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Experience"
            title="Crafted for Every Hour"
            subtitle="Authentic Swahili hospitality in the heart of Kilimani — whether it's sunrise breakfast, a celebratory sinia, or midnight nyama choma."
          />

          <div className="grid md:grid-cols-3 gap-6" data-stagger-group>
            <div data-stagger-item className="glass-light rounded-3xl p-7 card-hover">
              <div className="w-12 h-12 rounded-2xl bg-green/15 border border-green/25 flex items-center justify-center text-green mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                </svg>
              </div>
              <h3 className="serif text-2xl font-bold text-brown-dark mb-2.5">
                Open 24 Hours
              </h3>
              <p className="text-sm text-brown-dark/75 leading-relaxed">
                We never lock the garden gate. Drop in for fresh mahamri at
                daybreak, midday pilau, or smoky cuts long past midnight.
              </p>
            </div>

            <div data-stagger-item className="glass-light rounded-3xl p-7 card-hover">
              <div className="w-12 h-12 rounded-2xl bg-gold/20 border border-gold/40 flex items-center justify-center text-brown mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c.5 3-1.5 4.8-1.5 7.2 0 1.4 1 2.3 2.1 2.3 1.3 0 2.4-1.1 2.4-2.8 0-.8-.2-1.6-.6-2.4 2.3 1.4 3.6 3.7 3.6 6.2 0 3.6-2.7 6.5-6 6.5s-6-2.9-6-6.5c0-3.2 2.2-6.8 6-10.5Z" />
                </svg>
              </div>
              <h3 className="serif text-2xl font-bold text-brown-dark mb-2.5">
                Wood-Fired &amp; Garden Cats
              </h3>
              <p className="text-sm text-brown-dark/75 leading-relaxed">
                Dine under leafy canopies with Swahili lanterns while our
                resident cats — Maua, Simba, and Zawadi — greet tables with
                quiet charm.
              </p>
            </div>

            <div data-stagger-item className="glass-light rounded-3xl p-7 card-hover">
              <div className="w-12 h-12 rounded-2xl bg-terracotta/15 border border-terracotta/30 flex items-center justify-center text-terracotta mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="serif text-2xl font-bold text-brown-dark mb-2.5">
                Events &amp; Catering
              </h3>
              <p className="text-sm text-brown-dark/75 leading-relaxed">
                Weddings, birthdays, corporate feasts, and match-day nights in
                our sports lounge — secured smoothly with M-Pesa deposits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Plates — Photo + Glassmorphic Cards */}
      <section className="section page-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="From the Kitchen"
            title="A Taste of the Menu"
            subtitle="Coastal spice meets Nairobi charcoal smoke. Explore our crowd favorites before browsing the full menu."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger-group>
            {SIGNATURE_PLATES.map((item) => (
              <Link
                key={item.name}
                href="/menu"
                data-stagger-item
                className="group glass-light rounded-3xl overflow-hidden card-hover flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-espresso/70 backdrop-blur-md border border-gold/30 text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {item.cat}
                  </span>
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-xs font-bold text-brown-dark shadow-sm">
                    {item.price}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="serif text-xl font-bold text-brown-dark mb-1.5 group-hover:text-green transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-brown-dark/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-brown/10 flex items-center justify-between text-xs font-semibold text-green">
                    <span>View in Menu</span>
                    <span aria-hidden="true">&rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brown-dark text-cream font-semibold text-sm hover:bg-brown transition-colors shadow-lg"
            >
              See Full Swahili Menu &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Atmospheric Dark Glass Testimonial & Reserve CTA */}
      <section className="section mesh-dark relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-reveal="up" className="glass-dark rounded-3xl p-8 sm:p-12 md:p-14 text-center space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-[11px] font-semibold uppercase tracking-[0.2em]">
              Kilimani Favorite
            </span>
            <blockquote className="serif text-2xl sm:text-3xl md:text-4xl italic text-cream leading-snug max-w-3xl mx-auto">
              &ldquo;The kind of place you bring friends from out of town, stay
              until midnight, and still end up ordering one more plate of pilau
              while the cats nap beside your table.&rdquo;
            </blockquote>
            <p className="text-xs uppercase tracking-[0.2em] text-gold/85 font-semibold">
              — A Kilimani Regular
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3.5 justify-center">
              <Link
                href="/book"
                className="inline-flex h-12 items-center justify-center rounded-full gold-gradient text-espresso px-8 font-bold text-sm shadow-[0_10px_28px_rgba(212,163,115,0.3)] hover:brightness-105 transition-all"
              >
                Book Your Table
              </Link>
              <Link
                href="/events"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white/10 border border-white/20 text-cream px-8 font-semibold text-sm hover:bg-white/20 transition-all"
              >
                Plan an Event
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
