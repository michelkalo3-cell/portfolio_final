import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        border: "hsl(var(--border))",
        /* Palette fêtes : les utilitaires orange existants deviennent dorés / rouges.
           Les teintes claires (300/400) sont assombries pour rester lisibles sur fond neige. */
        orange: {
          100: "#FFF3D0",
          200: "#FFE7A8",
          300: "#A86E00",
          400: "#B47A00",
          500: "#F1B434",
          600: "#C8102E",
          700: "#A50F26",
          800: "#7E0B1D",
          900: "#5A0815",
        },
        emerald: {
          300: "#2F8F3F",
          400: "#1E792C",
          500: "#046A38",
          600: "#035A2F",
          700: "#024B29",
        },
        brand: {
          orange: "#F1B434",
          orange2: "#C8102E",
          orange3: "#FFD86B",
          dark: "#0B2141",
          dark2: "#041E42",
          dark3: "#46566D",
        },
      },
      keyframes: {
        "orbit-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "orbit-counter": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
      },
      animation: {
        "orbit-spin": "orbit-spin var(--orbit-duration, 24s) linear infinite",
        "orbit-counter": "orbit-counter var(--orbit-duration, 24s) linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
