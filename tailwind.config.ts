import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        paper: "rgb(var(--color-paper) / <alpha-value>)",
        mist: "rgb(var(--color-mist) / <alpha-value>)",
        moss: "rgb(var(--color-moss) / <alpha-value>)",
        clay: "rgb(var(--color-clay) / <alpha-value>)",
        ocean: "rgb(var(--color-ocean) / <alpha-value>)",
        gold: "rgb(var(--color-gold) / <alpha-value>)",
        rose: "rgb(var(--color-rose) / <alpha-value>)",
        sky: "rgb(var(--color-sky) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 70px rgb(var(--color-ink) / 0.12)",
        card: "0 1px 2px rgb(var(--color-ink) / 0.04), 0 10px 28px rgb(var(--color-ink) / 0.05)",
        "card-hover": "0 2px 4px rgb(var(--color-ink) / 0.04), 0 18px 40px rgb(var(--color-ink) / 0.09)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease-out both",
        "fade-in": "fade-in 500ms ease-out both"
      }
    },
  },
  plugins: [],
};

export default config;
