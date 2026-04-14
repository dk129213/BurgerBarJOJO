"use client";

import Image from "next/image";
import { StaggerReveal, StaggerChild } from "./ScrollReveal";

const links = [
  {
    name: "TripAdvisor",
    url: "https://www.tripadvisor.com/Restaurant_Review-g295371-d25467426-Reviews-Burger_bar_Jojo-Dubrovnik_Dubrovnik_Neretva_County_Dalmatia.html",
    domain: "tripadvisor.com",
  },
  {
    name: "Wanderlog",
    url: "https://wanderlog.com/place/details/6648031/burger-bar-jojo",
    domain: "wanderlog.com",
  },
  {
    name: "Wheree",
    url: "https://burger-bar-jojo.wheree.com",
    domain: "wheree.com",
  },
  {
    name: "Mindtrip",
    url: "https://mindtrip.ai/restaurant/dubrovnik-croatia/burger-bar-jojo/re-GiEB4xUK",
    domain: "mindtrip.ai",
  },
  {
    name: "Sluurpy",
    url: "https://www.sluurpy.com/en/dubrovnik/restaurant/8930002/burger-bar-jojo",
    domain: "sluurpy.com",
  },
];

export default function FeaturedOn() {
  return (
    <section className="bg-bg px-3 py-6 md:py-8">
      <div className="mx-auto max-w-[1280px]">
        <StaggerReveal
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4"
          staggerDelay={80}
          baseDelay={200}
        >
          {links.map((link) => (
            <StaggerChild key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-[8px] border border-border bg-surface px-3 py-1 font-body text-sm text-text-muted transition-all duration-200 hover:border-text-muted/30 hover:text-text-primary"
                style={{ borderRadius: "4px" }}
              >
                <Image
                  src={`https://www.google.com/s2/favicons?domain=${link.domain}&sz=32`}
                  alt={`${link.name} logo`}
                  width={20}
                  height={20}
                  className="h-[20px] w-[20px] rounded-sm"
                  unoptimized
                />
                <span className="transition-colors duration-200 group-hover:text-text-primary">
                  {link.name}
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="opacity-0 transition-all duration-200 group-hover:opacity-60"
                >
                  <path
                    d="M3 9L9 3M9 3H4M9 3v5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </StaggerChild>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
