export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  const alignClasses =
    align === "left" ? "text-left items-start" : "text-center items-center mx-auto";

  return (
    <div data-reveal="up" className={`flex flex-col mb-12 max-w-2xl ${alignClasses}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase mb-4 backdrop-blur-md border ${
            dark
              ? "bg-white/8 border-gold/30 text-gold"
              : "bg-white/75 border-brown/15 text-green shadow-sm"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`serif text-3xl md:text-5xl font-bold mb-4 italic tracking-tight ${
          dark ? "text-cream" : "text-brown-dark"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed ${
            dark ? "text-ivory/75" : "text-brown-dark/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
