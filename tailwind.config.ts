import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0D0D0D",
          charcoal: "#1A1A1A",
          gold: "#C9A96E",
          "gold-light": "#D4BA85",
          "gold-dark": "#A8884F",
          copper: "#B85C38",
          "copper-light": "#CF7A56",
          ivory: "#FAF7F2",
          cream: "#F5F0E8",
          "warm-gray": "#2A2A2A",
          "mid-gray": "#8A8578",
          "dark-gray": "#141414",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-hero": [
          "clamp(3.5rem, 10vw, 9rem)",
          { lineHeight: "0.9", letterSpacing: "-0.03em" },
        ],
        "display-xl": [
          "clamp(3rem, 8vw, 7rem)",
          { lineHeight: "0.95", letterSpacing: "-0.02em" },
        ],
        "display-lg": [
          "clamp(2.25rem, 5vw, 4.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.02em" },
        ],
        "display-md": [
          "clamp(1.75rem, 3vw, 2.75rem)",
          { lineHeight: "1.15", letterSpacing: "-0.01em" },
        ],
        "display-sm": [
          "clamp(1.25rem, 2vw, 1.75rem)",
          { lineHeight: "1.2", letterSpacing: "-0.01em" },
        ],
      },
      spacing: {
        section: "clamp(5rem, 12vw, 10rem)",
        "section-sm": "clamp(3rem, 8vw, 6rem)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "1000": "1000ms",
        "1200": "1200ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out forwards",
        "fade-in": "fade-in 1s ease-out forwards",
        "slide-down": "slide-down 0.4s ease-out forwards",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #C9A96E 0%, #D4BA85 50%, #A8884F 100%)",
        "dark-gradient":
          "linear-gradient(180deg, #0D0D0D 0%, #1A1A1A 50%, #0D0D0D 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
