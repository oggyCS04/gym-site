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
        red: {
          DEFAULT: "#e8202a",
          dark: "#b81820",
        },
        black: "#0a0a0a",
        dark: {
          DEFAULT: "#111111",
          2: "#1a1a1a",
          3: "#222222",
        },
        grey: "#888888",
        light: "#f0f0f0",
      },
      fontFamily: {
        bebas: ["var(--font-bebas-neue)", "sans-serif"],
        barlow: ["var(--font-barlow)", "sans-serif"],
        "barlow-condensed": ["var(--font-barlow-condensed)", "sans-serif"],
      },
      animation: {
        "hero-zoom": "heroZoom 20s ease-in-out infinite alternate",
        "fade-up": "fadeUp 1s ease both",
        "fade-up-delay": "fadeUp 1s 0.4s ease both",
      },
      keyframes: {
        heroZoom: {
          from: { transform: "scale(1.03)" },
          to: { transform: "scale(1.08)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
