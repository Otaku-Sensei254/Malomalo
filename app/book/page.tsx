"use client";

import { useState } from "react";
import Link from "next/link";

const PARTY_PRESETS = [2, 4, 6, 8, 12];

export default function Book() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [partySize, setPartySize] = useState<number>(2);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      date: String(formData.get("date") || ""),
      time: String(formData.get("time") || ""),
      partySize: Number(partySize || formData.get("partySize") || 2),
      specialRequests: String(formData.get("specialRequests") || ""),
    };

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to create reservation");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen mesh-dark pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000&auto=format&fit=crop"
          alt=""
          data-parallax
          className="w-full h-full object-cover opacity-20 scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/75 to-espresso" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open 24 Hours · Kilimani
          </span>
          <h1 className="serif text-4xl sm:text-5xl font-bold text-cream italic mb-3">
            Reserve Your Table
          </h1>
          <p className="text-sm sm:text-base text-ivory/75 max-w-xl mx-auto">
            Garden tables under the trees, cozy Swahili booths, or late-night
            BBQ terrace seating — pick any hour.
          </p>
        </div>

        {submitted ? (
          <div className="glass-light rounded-3xl p-8 sm:p-12 max-w-lg mx-auto text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-green/15 text-green flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="serif text-3xl font-bold text-brown-dark italic">
              Reservation Sent!
            </h2>
            <p className="text-sm text-brown-dark/75 leading-relaxed">
              We&rsquo;ve received your table request for{" "}
              <strong className="text-brown-dark">{partySize} guests</strong> and
              will confirm shortly. Check your email if provided.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="https://wa.me/254723207207?text=Hi%20Malo%20Malo%2C%20I%20just%20made%20a%20table%20reservation.%20Can%20you%20confirm%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-green text-white font-semibold text-sm hover:bg-green-dark transition-colors"
              >
                Confirm via WhatsApp
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-brown/30 text-brown-dark font-semibold text-sm hover:bg-white transition-colors"
              >
                Browse Menu
              </Link>
            </div>
            <p className="text-xs text-brown-dark/60 pt-2">
              Need immediate seating? Call{" "}
              <a href="tel:+254723207207" className="text-green font-semibold hover:underline">
                +254 723 207 207
              </a>
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 glass-light rounded-3xl p-7 sm:p-10 space-y-5"
            >
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-2">
                  Party Size
                </span>
                <div className="flex flex-wrap gap-2 items-center">
                  {PARTY_PRESETS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPartySize(n)}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        partySize === n
                          ? "bg-brown-dark text-cream border-brown-dark shadow-sm"
                          : "bg-white/75 text-brown-dark border-brown/20 hover:bg-white"
                      }`}
                    >
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </button>
                  ))}
                  <input
                    name="partySize"
                    type="number"
                    min={1}
                    value={partySize}
                    onChange={(e) => setPartySize(Math.max(1, Number(e.target.value) || 1))}
                    aria-label="Custom party size"
                    className="w-20 px-3 py-2 rounded-full border border-brown/20 bg-white/85 text-xs font-bold text-center text-brown-dark focus:border-green focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
                    Full name
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
                    Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="+254 7XX XXX XXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
                  Email (optional, for confirmation)
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
                    Date
                  </label>
                  <input
                    name="date"
                    type="date"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
                    Time (Open 24H)
                  </label>
                  <input
                    name="time"
                    type="time"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
                  Special requests
                </label>
                <textarea
                  name="specialRequests"
                  rows={3}
                  placeholder="Garden under the trees, birthday sinia, allergies..."
                  className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-terracotta/15 border border-terracotta/30 p-3 text-terracotta text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-green text-white font-semibold text-base hover:bg-green-dark disabled:opacity-60 transition-colors shadow-lg"
              >
                {loading ? "Sending Request…" : "Request Reservation"}
              </button>
            </form>

            <div className="lg:col-span-4 space-y-4">
              <div className="glass-dark rounded-3xl p-6 text-cream space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Direct Concierge
                </p>
                <h2 className="serif text-2xl font-bold italic">
                  Prefer to message?
                </h2>
                <p className="text-xs text-ivory/75 leading-relaxed">
                  For same-hour tables, big sinia platters, or late-night groups,
                  message our host desk directly on WhatsApp.
                </p>
                <a
                  href="https://wa.me/254723207207?text=Hi%20Malo%20Malo%2C%20I%20would%20like%20to%20book%20a%20table."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 rounded-full gold-gradient text-espresso font-bold text-xs hover:brightness-105 transition-all"
                >
                  WhatsApp Host Desk
                </a>
                <p className="text-xs text-ivory/65 text-center">
                  Or call{" "}
                  <a href="tel:+254723207207" className="text-gold font-semibold hover:underline">
                    +254 723 207 207
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
