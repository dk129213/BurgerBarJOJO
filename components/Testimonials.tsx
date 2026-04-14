"use client";

import ScrollReveal from "./ScrollReveal";
import { StaggerReveal, StaggerChild } from "./ScrollReveal";

const copy = {
  en: {
    label: "— what people say",
    headline: "DON'T TAKE OUR WORD.",
  },
  hr: {
    label: "— što ljudi kažu",
    headline: "NE VJERUJTE NAMA.",
  },
};

const reviews = [
  {
    text: "Hands down the best burger I had in Croatia. And I've been eating my way through the coast for two weeks.",
    textHR: "Definitivno najbolji burger koji sam pojeo u Hrvatskoj. A jeo sam se duž cijele obale dva tjedna.",
    author: "Marco T.",
    source: "Google",
    stars: 5,
  },
  {
    text: "Cheap, fast, incredible. The jalapeño fries alone are worth the walk from Old Town.",
    textHR: "Jeftino, brzo, nevjerojatno. Samo jalapeño pomfrit vrijedi šetnje iz Starog grada.",
    author: "Sarah K.",
    source: "TripAdvisor",
    stars: 5,
  },
  {
    text: "We came for a quick bite and ended up coming back three more times during our trip. The bacon burger is unreal.",
    textHR: "Došli smo na brzi zalogaj i vraćali se još tri puta tijekom putovanja. Bacon burger je nerealan.",
    author: "James & Lily",
    source: "Google",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-[2px]">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#D4720A">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({ lang }: { lang: "en" | "hr" }) {
  const t = copy[lang];

  return (
    <section className="bg-bg px-3 py-12 md:py-16">
      <div className="mx-auto max-w-[1280px]">
        <ScrollReveal animation="fade-up">
          <span className="block font-body text-xs uppercase tracking-[0.15em] text-text-muted">
            {t.label}
          </span>
          <h2 className="mt-1 font-display text-headline uppercase text-text-primary">
            {t.headline}
          </h2>
        </ScrollReveal>

        <StaggerReveal className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6" staggerDelay={150}>
          {reviews.map((review, i) => (
            <StaggerChild key={i}>
              <div className="flex h-full flex-col justify-between border border-border bg-surface p-4 md:p-5" style={{ borderRadius: "4px" }}>
                <div>
                  <Stars count={review.stars} />
                  <p className="mt-3 font-body text-body leading-relaxed text-text-primary">
                    &ldquo;{lang === "hr" ? review.textHR : review.text}&rdquo;
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-body text-sm font-medium text-text-primary">
                    {review.author}
                  </span>
                  <span className="font-body text-xs uppercase tracking-[0.1em] text-text-muted">
                    {review.source}
                  </span>
                </div>
              </div>
            </StaggerChild>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
