import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "Avenir Next", "Segoe UI", "sans-serif"],
        display: ["Syne", "Plus Jakarta Sans", "Trebuchet MS", "sans-serif"]
      },
      colors: {
        surface: "hsl(var(--surface))",
        ink: "hsl(var(--ink))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        muted: "hsl(var(--muted))",
        border: "hsl(var(--border))"
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to right, hsl(var(--border) / 0.18) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border) / 0.18) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(circle at 20% 20%, rgba(106, 230, 188, 0.3) 0, transparent 45%), radial-gradient(circle at 80% 10%, rgba(82, 102, 255, 0.25) 0, transparent 40%), radial-gradient(circle at 50% 80%, rgba(226, 146, 74, 0.2) 0, transparent 35%)"
      },
      boxShadow: {
        glow: "0 15px 55px -20px rgba(106, 230, 188, 0.6)",
        card: "0 20px 60px -35px rgba(12, 14, 21, 0.65)"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 22s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
