import React from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative min-h-[54vh] flex items-center justify-center overflow-hidden bg-espresso pt-28 pb-16">
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrl}
          alt={imageAlt}
          data-parallax
          className="w-full h-full object-cover opacity-50 scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/55 to-espresso/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,163,115,0.22),transparent_50%)]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-dark rounded-3xl px-6 py-10 sm:px-12 sm:py-12 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/35 text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {eyebrow}
          </span>
          <h1 className="serif text-4xl sm:text-5xl md:text-6xl font-bold text-cream mb-4 italic tracking-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}
