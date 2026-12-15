import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── PlacePro Design Tokens — White + Emerald Green ── */
        brand: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",   /* primary emerald */
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        surface: {
          DEFAULT: "#ffffff",   /* pure white – main bg */
          card: "#f8fffe",   /* very light mint card */
          hover: "#ecfdf5",   /* light green hover */
          border: "#d1fae5",   /* soft green border */
          muted: "#6ee7b7",   /* emerald muted */
        },
        accent: {
          green: "#10b981",
          mint: "#d1fae5",
          teal: "#14b8a6",
          cyan: "#06b6d4",
          emerald: "#059669",
          amber: "#f59e0b",
          rose: "#f43f5e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(-8px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "aurora-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.25s ease-out",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "aurora-shift": "aurora-shift 6s ease infinite",
      },
      boxShadow: {
        glow: "0 0 24px rgba(16,185,129,0.2)",
        "glow-teal": "0 0 24px rgba(20,184,166,0.15)",
        "glow-mint": "0 0 24px rgba(167,243,208,0.25)",
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-lg": "0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #047857 0%, #10b981 50%, #14b8a6 100%)",
        "gradient-card":
          "linear-gradient(145deg, rgba(248,255,254,0.95) 0%, rgba(255,255,255,1) 100%)",
        "gradient-aurora":
          "linear-gradient(135deg, #064e3b, #059669, #10b981, #14b8a6)",
      },
    },
  },
  plugins: [],
};
export default config;
