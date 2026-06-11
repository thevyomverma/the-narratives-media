import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF2F8",
          100: "#D8E0EE",
          200: "#AFC0DC",
          300: "#7E97C2",
          400: "#4E6CA3",
          500: "#2E4A7D",
          600: "#1E3560",
          700: "#142647",
          800: "#0D1B34",
          900: "#0A1428",
          950: "#060D1C",
        },
        gold: {
          300: "#E8CD7E",
          400: "#DDBB55",
          500: "#C9A227",
          600: "#A98620",
          700: "#866A19",
        },
        mist: "#F5F7FA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        premium: "0 24px 60px -24px rgba(10, 20, 40, 0.35)",
        card: "0 8px 30px -12px rgba(10, 20, 40, 0.18)",
        glow: "0 0 40px rgba(201, 162, 39, 0.25)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 7s ease-in-out infinite",
        "float-delay": "float 8s ease-in-out 1.2s infinite",
        marquee: "marquee 36s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
