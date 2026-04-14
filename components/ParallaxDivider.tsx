const copy = {
  en: "LIFE'S TOO SHORT FOR BAD BURGERS.",
  hr: "ŽIVOT JE PREKRATAK ZA LOŠE BURGERE.",
};

export default function ParallaxDivider({ lang }: { lang: "en" | "hr" }) {
  return (
    <section
      className="parallax-bg relative flex min-h-[320px] items-center justify-center overflow-hidden md:min-h-[400px]"
      style={{
        backgroundImage: "url('/images/backgrounds/divider.webp')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 px-3 text-center">
        <p className="font-display text-headline uppercase tracking-wide text-text-primary md:text-display">
          {copy[lang]}
        </p>
        <div className="mx-auto mt-3 h-px w-[48px] bg-accent" />
      </div>
    </section>
  );
}
