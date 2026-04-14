import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      bg: "#0f0f0f",
      surface: "#1a1a1a",
      accent: "#D4720A",
      "accent-dim": "#8C4A06",
      "text-primary": "#F0EDE8",
      "text-muted": "#8A8580",
      border: "#2a2a2a",
      black: "#000000",
      white: "#ffffff",
    },
    spacing: {
      "0": "0px",
      "1": "8px",
      "2": "16px",
      "3": "24px",
      "4": "32px",
      "5": "40px",
      "6": "48px",
      "7": "56px",
      "8": "64px",
      "9": "72px",
      "10": "80px",
      "11": "88px",
      "12": "96px",
      "14": "112px",
      "16": "128px",
      "20": "160px",
      "px": "1px",
    },
    borderRadius: {
      none: "0px",
      sm: "2px",
      DEFAULT: "4px",
      full: "9999px",
    },
    fontFamily: {
      display: ["var(--font-bebas)", "sans-serif"],
      body: ["var(--font-inter)", "sans-serif"],
      mono: ["ui-monospace", "SFMono-Regular", "monospace"],
    },
    fontSize: {
      "display": ["clamp(4rem, 8vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "0.04em" }],
      "headline": ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "0.04em" }],
      "title": ["clamp(1.5rem, 3vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "0.03em" }],
      "body-lg": ["1.125rem", { lineHeight: "1.7" }],
      "body": ["1rem", { lineHeight: "1.7" }],
      "sm": ["0.875rem", { lineHeight: "1.6" }],
      "xs": ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.08em" }],
      "mono": ["1.125rem", { lineHeight: "1" }],
    },
    extend: {
      backgroundImage: {
        "hero-gradient": "linear-gradient(to bottom, rgba(0,0,0,0.6), #0f0f0f)",
      },
    },
  },
  plugins: [],
};

export default config;
