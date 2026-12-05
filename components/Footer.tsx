import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden mesh-dark text-cream border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-dark rounded-3xl p-8 md:p-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-3">
                <img
                  src="/malomalo.jpg"
                  alt="Malo Malo BBQ logo"
                  className="h-11 w-11 rounded-full object-cover border border-gold/55 shadow-sm shrink-0"
                />
                <div>
                  <div className="serif text-2xl font-bold text-cream italic">
                    Malo Malo <span className="text-gold">BBQ</span>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold/80 font-semibold">
                    Swahili Cuisine · Kilimani, Nairobi
                  </p>
                </div>
              </div>
              <p className="text-sm text-ivory/75 leading-relaxed max-w-md">
                Wood-fired nyama choma, coconut fish sinia, Swahili breakfast at
                dawn, and a garden filled with old trees and resident cats — open
                24 hours a day.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-gold/25 text-xs font-semibold text-gold">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open 24 Hours · 7 Days a Week
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-gold uppercase tracking-[0.18em] mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-ivory/80">
                {[
                  { href: "/menu", label: "The Menu" },
                  { href: "/book", label: "Book a Table" },
                  { href: "/events", label: "Events & Catering" },
                  { href: "/gallery", label: "Gallery" },
                  { href: "/about", label: "Our Story & Cats" },
                  { href: "/contact", label: "Location & Hours" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-gold transition-colors inline-flex items-center gap-1.5"
                    >
                      <span className="text-gold/60">›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h3 className="text-xs font-semibold text-gold uppercase tracking-[0.18em]">
                Connect &amp; Reserve
              </h3>
              <div className="space-y-2.5 text-sm text-ivory/80">
                <p>
                  <span className="text-ivory/50 block text-xs">Phone</span>
                  <a href="tel:+254723207207" className="text-gold font-medium hover:underline">
                    +254 723 207 207
                  </a>
                </p>
                <p>
                  <span className="text-ivory/50 block text-xs">Email</span>
                  <a
                    href="mailto:reservations@malomalorestaurant.co.ke"
                    className="text-ivory/90 hover:text-gold transition-colors break-all"
                  >
                    reservations@malomalorestaurant.co.ke
                  </a>
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href="https://wa.me/254723207207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-green text-white text-xs font-semibold hover:bg-green-dark transition-colors"
                >
                  WhatsApp Concierge
                </a>
                <Link
                  href="/book"
                  className="px-4 py-2 rounded-full border border-gold/40 text-gold text-xs font-semibold hover:bg-gold hover:text-espresso transition-colors"
                >
                  Reserve Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ivory/55 px-2">
          <p>&copy; {new Date().getFullYear()} Malo Malo BBQ Swahili Cuisine. Kilimani, Nairobi.</p>
          <p>
            Delivery exclusively via{" "}
            <a
              href="https://glovoapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold font-semibold hover:underline"
            >
              Glovo
            </a>{" "}
            &middot; Dine-in &amp; takeaway open 24/7
          </p>
        </div>
      </div>
    </footer>
  );
}
