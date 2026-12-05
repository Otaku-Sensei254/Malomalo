"use client";

import { useState } from "react";

export function CateringForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      eventType: String(formData.get("eventType") || "wedding"),
      eventDate: String(formData.get("eventDate") || ""),
      guestCount: String(formData.get("guestCount") || ""),
      budget: String(formData.get("budget") || ""),
      details: String(formData.get("details") || ""),
    };

    try {
      const res = await fetch("/api/catering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to submit catering inquiry");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-light rounded-3xl p-8 sm:p-10 text-center space-y-4">
        <div className="h-14 w-14 rounded-full bg-green/15 text-green flex items-center justify-center mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="serif text-2xl font-bold text-brown-dark italic">
          Inquiry Received!
        </h3>
        <p className="text-sm text-brown-dark/75 max-w-md mx-auto leading-relaxed">
          Thank you for reaching out. Our Kilimani events coordinator will
          contact you shortly with tailored Swahili catering packages and M-Pesa
          deposit details.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href="https://wa.me/254723207207?text=Hi%20Malo%20Malo%2C%20I%20just%20submitted%20a%20catering%20inquiry."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-green text-white text-xs font-semibold hover:bg-green-dark transition-colors"
          >
            Follow Up on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-5 py-2.5 rounded-full border border-brown/30 text-brown-dark text-xs font-semibold hover:bg-white/70 transition-colors"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-light rounded-3xl p-7 sm:p-10 space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
            Full name
          </label>
          <input
            name="name"
            type="text"
            required
            placeholder="Amina Hassan"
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
          Email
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
            Event type
          </label>
          <select
            name="eventType"
            className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
          >
            <option value="wedding">Wedding</option>
            <option value="corporate">Corporate</option>
            <option value="birthday">Birthday</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
            Event date
          </label>
          <input
            name="eventDate"
            type="date"
            required
            className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
            Guest count
          </label>
          <input
            name="guestCount"
            type="number"
            min={1}
            placeholder="50"
            className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
            Budget (KSh)
          </label>
          <input
            name="budget"
            type="text"
            placeholder="e.g. 50,000"
            className="w-full px-4 py-2.5 rounded-xl border border-brown/20 bg-white/80 text-sm text-brown-dark focus:border-green focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brown-dark/75 mb-1.5">
          Event details &amp; menu preferences
        </label>
        <textarea
          name="details"
          rows={4}
          placeholder="Tell us about your event, preferred sinia platters, dietary needs..."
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
        className="w-full py-3.5 rounded-full bg-green text-white font-semibold text-sm hover:bg-green-dark disabled:opacity-60 transition-colors shadow-lg"
      >
        {loading ? "Sending Inquiry…" : "Send Catering Inquiry"}
      </button>
    </form>
  );
}
