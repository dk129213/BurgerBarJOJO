"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const nav = {
  en: {
    menu: "Menu",
    about: "About",
    findUs: "Find Us",
  },
  hr: {
    menu: "Jelovnik",
    about: "O nama",
    findUs: "Pronađi nas",
  },
};

export default function Navbar({ lang }: { lang: "en" | "hr" }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = nav[lang];
  const prefix = lang === "hr" ? "/hr" : "";
  const altLang = lang === "hr" ? "en" : "hr";
  const altHref = lang === "hr" ? "/" : "/hr";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-bg/80 backdrop-blur-sm border-b border-border"
            : "bg-bg"
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-3 py-2">
          <Link
            href={prefix || "/"}
            className="flex items-center gap-1"
          >
            <Image
              src="/images/logo.svg"
              alt="JOJO logo"
              width={36}
              height={36}
              className="h-[36px] w-[36px]"
            />
            <span className="font-display text-[28px] tracking-wide text-accent">
              JOJO
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-5 md:flex">
            <a
              href={`${prefix}#menu`}
              className="font-body text-[13px] uppercase tracking-[0.15em] text-text-primary transition-colors hover:text-accent"
            >
              {t.menu}
            </a>
            <a
              href={`${prefix}#about`}
              className="font-body text-[13px] uppercase tracking-[0.15em] text-text-primary transition-colors hover:text-accent"
            >
              {t.about}
            </a>
            <a
              href={`${prefix}#find-us`}
              className="font-body text-[13px] uppercase tracking-[0.15em] text-text-primary transition-colors hover:text-accent"
            >
              {t.findUs}
            </a>
            <span className="text-border">|</span>
            <Link
              href={altHref}
              className="font-body text-[13px] uppercase tracking-[0.15em] text-text-muted transition-colors hover:text-accent"
            >
              {altLang.toUpperCase()}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-[5px] md:hidden"
            aria-label="Toggle navigation"
          >
            <span
              className={`block h-[2px] w-[24px] bg-text-primary transition-transform duration-200 ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-[24px] bg-text-primary transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-[24px] bg-text-primary transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-bg">
          <a
            href={`${prefix}#menu`}
            onClick={() => setMobileOpen(false)}
            className="font-display text-headline uppercase tracking-wide text-text-primary"
          >
            {t.menu}
          </a>
          <a
            href={`${prefix}#about`}
            onClick={() => setMobileOpen(false)}
            className="font-display text-headline uppercase tracking-wide text-text-primary"
          >
            {t.about}
          </a>
          <a
            href={`${prefix}#find-us`}
            onClick={() => setMobileOpen(false)}
            className="font-display text-headline uppercase tracking-wide text-text-primary"
          >
            {t.findUs}
          </a>
          <div className="mt-4 flex gap-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`font-body text-sm uppercase tracking-[0.15em] ${
                lang === "en" ? "text-accent" : "text-text-muted"
              }`}
            >
              EN
            </Link>
            <span className="text-border">|</span>
            <Link
              href="/hr"
              onClick={() => setMobileOpen(false)}
              className={`font-body text-sm uppercase tracking-[0.15em] ${
                lang === "hr" ? "text-accent" : "text-text-muted"
              }`}
            >
              HR
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
