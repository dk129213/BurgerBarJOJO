"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Animation =
  | "fade-up"
  | "fade-down"
  | "slide-left"
  | "slide-right"
  | "scale-up"
  | "rotate-in"
  | "blur-in"
  | "split-rise"
  | "stagger";

interface ScrollRevealProps {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

const initialStyles: Record<Animation, string> = {
  "fade-up": "translate-y-[60px] opacity-0",
  "fade-down": "translate-y-[-40px] opacity-0",
  "slide-left": "translate-x-[-80px] opacity-0",
  "slide-right": "translate-x-[80px] opacity-0",
  "scale-up": "scale-[0.85] opacity-0",
  "rotate-in": "rotate-[8deg] scale-[0.9] opacity-0 origin-bottom-left",
  "blur-in": "opacity-0 blur-[12px] scale-[0.97]",
  "split-rise": "translate-y-[40px] opacity-0 skew-y-[2deg]",
  "stagger": "translate-y-[30px] opacity-0",
};

const activeStyles: Record<Animation, string> = {
  "fade-up": "translate-y-0 opacity-100",
  "fade-down": "translate-y-0 opacity-100",
  "slide-left": "translate-x-0 opacity-100",
  "slide-right": "translate-x-0 opacity-100",
  "scale-up": "scale-100 opacity-100",
  "rotate-in": "rotate-0 scale-100 opacity-100 origin-bottom-left",
  "blur-in": "opacity-100 blur-0 scale-100",
  "split-rise": "translate-y-0 opacity-100 skew-y-0",
  "stagger": "translate-y-0 opacity-100",
};

export default function ScrollReveal({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  className = "",
  threshold = 0.15,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.dataset.visible = "true";
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold]);

  const cubic = "cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <div
      ref={ref}
      className={`${initialStyles[animation]} ${className}`}
      style={{
        transitionProperty: "transform, opacity, filter",
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: cubic,
      }}
      data-animation={animation}
      data-visible="false"
    >
      {children}
      <style>{`
        [data-animation][data-visible="true"] {
          transform: none !important;
          opacity: 1 !important;
          filter: none !important;
        }
      `}</style>
    </div>
  );
}

/* Stagger wrapper — animates direct children with incremental delays */
export function StaggerReveal({
  children,
  staggerDelay = 100,
  baseDelay = 0,
  className = "",
}: {
  children: ReactNode;
  staggerDelay?: number;
  baseDelay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const kids = container.querySelectorAll<HTMLElement>("[data-stagger-child]");
          kids.forEach((child, i) => {
            child.style.transitionDelay = `${baseDelay + i * staggerDelay}ms`;
            child.dataset.visible = "true";
          });
          observer.unobserve(container);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [staggerDelay, baseDelay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerChild({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-stagger-child
      data-visible="false"
      className={`translate-y-[30px] opacity-0 ${className}`}
      style={{
        transitionProperty: "transform, opacity",
        transitionDuration: "600ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );
}
