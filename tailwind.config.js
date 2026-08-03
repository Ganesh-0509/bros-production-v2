/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          canvas: "#050507",
          card: "#0F0F14",
          border: "rgba(255, 255, 255, 0.10)",
          text: "#FAFAFA",
          muted: "#A1A1AA",
          gold: "#F59E0B",
          production: "#E11D48",
          marketing: "#06B6D4",
          clothing: "#84CC16",
          printora: "#D946EF",
        },
        cinema: {
          black: "#050507",
          dark: "#0F0F14",
          card: "#0F0F14",
          border: "rgba(255, 255, 255, 0.10)",
          gold: "#F59E0B",
          cream: "#FAFAFA",
          muted: "#A1A1AA",
          red: "#E11D48",
        },
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Outfit", "sans-serif"],
        body: ["DM Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "DM Mono", "monospace"],
      },
      letterSpacing: {
        cinematic: "0.2em",
        ultra: "0.35em",
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "border-beam": "borderBeam 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0%)" },
          to: { transform: "translateX(-50%)" },
        },
        borderBeam: {
          "100%": { "offset-distance": "100%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.8" },
          "50%": { opacity: "0.4" },
        },
      },
    },
  },
  plugins: [],
};
