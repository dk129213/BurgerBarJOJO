"use client";

import type { MenuItem } from "@/sanity/lib/queries";
import ScrollReveal from "./ScrollReveal";
import { StaggerReveal, StaggerChild } from "./ScrollReveal";

interface MenuClientProps {
  lang: "en" | "hr";
  label: string;
  headline: string;
  note: string;
  categories: Record<string, string>;
  grouped: Record<string, MenuItem[]>;
  categoryOrder: string[];
}

export default function MenuClient({
  lang,
  label,
  headline,
  note,
  categories,
  grouped,
  categoryOrder,
}: MenuClientProps) {
  return (
    <section id="menu" className="bg-surface px-3 py-12 md:py-16">
      <div className="mx-auto max-w-[1280px]">
        <ScrollReveal animation="fade-up">
          <span className="block font-body text-xs uppercase tracking-[0.15em] text-text-muted">
            {label}
          </span>
          <h2 className="mt-1 font-display text-headline uppercase text-text-primary">
            {headline}
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
          {categoryOrder.map((cat, catIdx) => {
            const catItems = grouped[cat];
            if (!catItems || catItems.length === 0) return null;
            return (
              <ScrollReveal key={cat} animation="blur-in" delay={catIdx * 120} duration={800}>
                <div>
                  <h3 className="mb-3 font-display text-title uppercase tracking-wide text-accent">
                    {categories[cat] || cat}
                  </h3>
                  <StaggerReveal staggerDelay={60}>
                    <div className="flex flex-col">
                      {catItems.map((item) => (
                        <StaggerChild key={item._id}>
                          <div className="flex items-baseline justify-between gap-3 border-b border-border py-2">
                            <div className="min-w-0 flex-1">
                              <span className="font-body text-body font-medium uppercase text-text-primary">
                                {lang === "hr" ? item.nameHR || item.name : item.name}
                              </span>
                              {(lang === "hr"
                                ? item.descriptionHR || item.description
                                : item.description) && (
                                <p className="mt-[4px] font-body text-sm text-text-muted">
                                  {lang === "hr"
                                    ? item.descriptionHR || item.description
                                    : item.description}
                                </p>
                              )}
                            </div>
                            <span className="flex-shrink-0 font-mono text-mono text-accent">
                              €{item.price}
                            </span>
                          </div>
                        </StaggerChild>
                      ))}
                    </div>
                  </StaggerReveal>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal animation="fade-up" delay={400}>
          <p className="mt-8 font-body text-sm italic text-text-muted">
            {note}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
