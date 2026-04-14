import Grain from "./Grain";

const copy = {
  en: {
    line1: "BEST BURGER",
    line2: "IN DUBROVNIK.",
    sub: "Fresh. Cheap. No nonsense. Just outside Pile Gate.",
    cta: "See the Menu",
  },
  hr: {
    line1: "NAJBOLJI BURGER",
    line2: "U DUBROVNIKU.",
    sub: "Svježe. Povoljno. Bez komplikacija. Odmah kod Vrata od Pila.",
    cta: "Pogledaj jelovnik",
  },
};

export default function Hero({ lang }: { lang: "en" | "hr" }) {
  const t = copy[lang];
  const prefix = lang === "hr" ? "/hr" : "";

  return (
    <section className="relative flex h-[100svh] items-end overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero.webp')" }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-hero-gradient" />
      {/* Grain */}
      <Grain />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-3 pb-16 md:pb-20">
        <div className="overflow-hidden">
          <h1>
            <span className="hero-animate block font-display text-display uppercase text-text-primary">
              {t.line1}
            </span>
          </h1>
        </div>
        <div className="overflow-hidden">
          <span className="hero-animate hero-animate-delay-1 block font-display text-display uppercase text-accent">
            {t.line2}
          </span>
        </div>
        <div className="overflow-hidden">
          <p className="hero-animate hero-animate-delay-2 mt-3 max-w-[480px] font-body text-body text-text-muted">
            {t.sub}
          </p>
        </div>
        <div className="overflow-hidden">
          <a
            href={`${prefix}#menu`}
            className="hero-animate hero-animate-delay-3 mt-5 inline-flex items-center gap-2 border border-accent px-4 py-1 font-body text-sm uppercase tracking-[0.12em] text-accent transition-all duration-200 hover:bg-accent hover:text-bg hover:gap-3"
            style={{ borderRadius: "4px" }}
          >
            {t.cta}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Section divider — animated line */}
      <div className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2">
        <div className="animate-line-grow h-px w-[64px] bg-accent" />
      </div>
    </section>
  );
}
