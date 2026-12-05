"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function PageLoader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const card = cardRef.current;
    const bar = barRef.current;
    if (!overlay || !card || !bar) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      overlay.style.display = "none";
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        card,
        { scale: 0.9, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
      )
        .fromTo(
          bar,
          { scaleX: 0, transformOrigin: "0% 50%" },
          { scaleX: 1, duration: 0.65, ease: "power2.inOut" },
          "-=0.15"
        )
        .to(card, {
          scale: 0.96,
          opacity: 0,
          y: -12,
          duration: 0.3,
          ease: "power2.in",
        })
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.55,
            ease: "power4.inOut",
          },
          "-=0.12"
        );
    });

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center mesh-dark px-6"
    >
      <div
        ref={cardRef}
        className="glass-dark rounded-3xl px-10 py-9 flex flex-col items-center text-center max-w-xs w-full"
      >
        <div className="relative mb-5">
          <div className="absolute -inset-2 rounded-full border border-gold/40 border-t-gold animate-spin" style={{ animationDuration: "3s" }} />
          <img
            src="/malomalo.jpg"
            alt="Malo Malo BBQ"
            className="relative h-20 w-20 rounded-full object-cover border-2 border-gold/70 shadow-[0_0_36px_rgba(212,163,115,0.45)]"
          />
        </div>

        <p className="text-xl font-bold tracking-tight text-cream">
          Malo Malo <span className="text-gold">BBQ</span>
        </p>
        <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/65 mt-1">
          Kilimani · Open 24 Hours
        </p>

        <div className="mt-6 h-1 w-40 rounded-full bg-white/10 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full rounded-full gold-gradient"
          />
        </div>
      </div>
    </div>
  );
}
