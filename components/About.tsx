"use client";

import ScrollReveal from "./ScrollReveal";

const copy = {
  en: {
    quote: '"Almost favourite burger of all time."',
    headline: "We don't do fancy. We do good.",
    body: "Burger Bar JOJO opened in 2019 with one idea: make an honest burger at an honest price. We grill everything to order in a tiny kitchen just outside Pile Gate — no reservations, no pretense, no €20 burgers. Just good meat, fresh bread, and cold drinks steps away from Dubrovnik's old town.",
    body2: "The garden seats maybe thirty. The menu fits on a napkin. People come back because the food is real and the price is right.",
    statGoogle: "4.7★",
    statGoogleLabel: "Google Reviews",
    statPrice: "€5–10",
    statPriceLabel: "per meal",
  },
  hr: {
    quote: '"Skoro najdraži burger svih vremena."',
    headline: "Ne radimo fancy. Radimo dobro.",
    body: "Burger Bar JOJO otvoren je 2019. s jednom idejom: napraviti pošten burger po poštenoj cijeni. Sve pečemo po narudžbi u maloj kuhinji odmah kod Vrata od Pila — bez rezervacija, bez pretencioznosti, bez burgera od €20. Samo dobro meso, svježi kruh i hladna pića nadomak dubrovačkog Starog grada.",
    body2: "Vrt ima možda trideset mjesta. Jelovnik stane na salvetu. Ljudi se vraćaju jer je hrana prava i cijena poštena.",
    statGoogle: "4.7★",
    statGoogleLabel: "Google recenzije",
    statPrice: "€5–10",
    statPriceLabel: "po obroku",
  },
};

export default function About({ lang }: { lang: "en" | "hr" }) {
  const t = copy[lang];

  return (
    <section id="about" className="bg-bg px-3 py-12 md:py-16">
      <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-2 md:gap-12">
        {/* Left — decorative quote */}
        <ScrollReveal animation="rotate-in" duration={900}>
          <div className="relative flex items-center justify-center overflow-hidden py-10 md:py-16">
            {/* Watermark */}
            <span
              aria-hidden
              className="absolute select-none font-display text-[clamp(8rem,20vw,16rem)] uppercase leading-none text-text-primary"
              style={{ opacity: 0.04 }}
            >
              JOJO
            </span>
            <p
              className="relative font-display text-title uppercase text-accent md:text-headline"
              style={{ transform: "skewX(-4deg)" }}
            >
              {t.quote}
            </p>
          </div>
        </ScrollReveal>

        {/* Right — content */}
        <div className="flex flex-col justify-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-display text-headline uppercase text-text-primary">
              {t.headline}
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <p className="mt-3 font-body text-body leading-relaxed text-text-muted">
              {t.body}
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="mt-2 font-body text-body leading-relaxed text-text-muted">
              {t.body2}
            </p>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal animation="split-rise" delay={300}>
            <div className="mt-6 flex gap-8">
              <div>
                <span className="block font-display text-title text-text-primary">
                  {t.statGoogle}
                </span>
                <span className="font-body text-xs uppercase tracking-[0.1em] text-text-muted">
                  {t.statGoogleLabel}
                </span>
              </div>
              <div>
                <span className="block font-display text-title text-text-primary">
                  {t.statPrice}
                </span>
                <span className="font-body text-xs uppercase tracking-[0.1em] text-text-muted">
                  {t.statPriceLabel}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
