import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1a6b3c",
          light: "#22c55e",
          dark: "#0f4a2a",
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        accent: {
          DEFAULT: "#d4a017",
          light: "#f59e0b",
          dark: "#b45309",
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0f4a2a 0%, #1a6b3c 50%, #166534 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #b45309 0%, #d4a017 50%, #f59e0b 100%)",
        "section-gradient":
          "linear-gradient(180deg, #f0fdf4 0%, #ffffff 50%, #f0fdf4 100%)",
      },
      boxShadow: {
        gold: "0 4px 24px rgba(212, 160, 23, 0.35)",
        green: "0 4px 24px rgba(26, 107, 60, 0.35)",
        card: "0 8px 32px rgba(0,0,0,0.08)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.15)",
        float: "0 20px 60px rgba(26, 107, 60, 0.25)",
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
