/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          black: "#08090b",
          dark: "#0f1015",
          card: "#161820",
          border: "#262936",
          emerald: "#10b981",
          "emerald-light": "#34d399",
          "emerald-dark": "#059669",
          gold: "#eab308",
          "gold-light": "#fde047",
          crimson: "#ef4444",
          orange: "#f97316",
          indigo: "#8b5cf6",
          cream: "#f4f4f6",
          muted: "#8e8e9c",
        },
        cinema: {
          black: "#08090b",
          dark: "#0f1015",
          card: "#161820",
          border: "#262936",
          gold: "#10b981",
          "gold-light": "#34d399",
          "gold-dark": "#059669",
          cream: "#f4f4f6",
          muted: "#8e8e9c",
          red: "#ef4444",
        },
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Outfit", "sans-serif"],
        body: ["DM Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "DM Mono", "monospace"],
        accent: ["Plus Jakarta Sans", "sans-serif"],
      },
      letterSpacing: {
        cinematic: "0.2em",
        ultra: "0.35em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        marquee: "marquee 35s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        marquee: {
          from: { transform: "translateX(0%)" },
          to: { transform: "translateX(-50%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.8", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
