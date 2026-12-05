import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function Contact() {
  return (
    <div className="relative">
      <PageHero
        eyebrow="24/7 Hospitality"
        title="Contact Us"
        subtitle="Questions about late-night tables, group sinia platters, or private events? Reach us any hour."
        imageUrl="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Malo Malo BBQ Contact"
      />

      <section className="section max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start" data-stagger-group>
          <div data-stagger-item className="lg:col-span-5 space-y-6">
            <div className="glass-light rounded-3xl p-7 sm:p-8 space-y-6">
              <h2 className="serif text-2xl font-bold text-brown-dark italic">
                Get in Touch
              </h2>

              <div className="space-y-4">
                <a
                  href="tel:+254723207207"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/65 border border-white hover:border-green/35 transition-colors"
                >
                  <span className="h-11 w-11 rounded-xl bg-green/15 text-green flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brown-dark/60">
                      Phone
                    </p>
                    <p className="text-base font-bold text-brown-dark">+254 723 207 207</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/254723207207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/65 border border-white hover:border-green/35 transition-colors"
                >
                  <span className="h-11 w-11 rounded-xl bg-green/15 text-green flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brown-dark/60">
                      WhatsApp
                    </p>
                    <p className="text-base font-bold text-green">Chat on WhatsApp &rarr;</p>
                  </div>
                </a>

                <a
                  href="mailto:reservations@malomalorestaurant.co.ke"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/65 border border-white hover:border-green/35 transition-colors"
                >
                  <span className="h-11 w-11 rounded-xl bg-gold/20 text-brown flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brown-dark/60">
                      Email
                    </p>
                    <p className="text-sm font-bold text-brown-dark truncate">
                      reservations@malomalorestaurant.co.ke
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass-dark rounded-3xl p-7 sm:p-8 text-cream space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="serif text-2xl font-bold italic text-cream">Hours</h2>
                <span className="px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 text-xs font-semibold">
                  Always Open
                </span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gold/20 pb-2.5">
                  <span className="text-ivory/70">Monday – Sunday</span>
                  <span className="font-semibold text-gold">Open 24 hours</span>
                </div>
                <div className="flex justify-between border-b border-gold/20 pb-2.5">
                  <span className="text-ivory/70">Kitchen &amp; Grill</span>
                  <span className="font-semibold text-gold">Open 24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ivory/70">Last call</span>
                  <span className="font-semibold text-cream">Never — we never close</span>
                </div>
              </div>
              <p className="text-xs text-ivory/65 pt-2">
                Delivery via <strong className="text-gold">Glovo</strong>. We don&rsquo;t run our own delivery riders.
              </p>
            </div>
          </div>

          <div data-stagger-item className="lg:col-span-7 glass-light rounded-3xl p-4 sm:p-5">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] min-h-[420px] bg-espresso/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.6!2d36.7872!3d-1.2834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMwJzQ0LjAiTiAzNsKwNDMnMTIuMiJF!5e0!3m2!1sen!2ske!4v1"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover"
                title="Kilimani location map"
              />
            </div>
            <div className="mt-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="serif text-lg font-bold text-brown-dark">
                  Malo Malo BBQ · Kilimani
                </p>
                <p className="text-xs text-brown-dark/65">Nairobi, Kenya</p>
              </div>
              <Link
                href="/book"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-green text-white text-xs font-semibold hover:bg-green-dark transition-colors"
              >
                Reserve a Garden Table &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
