import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#123D32",
          50: "#EAF1EE",
          100: "#C9DAD3",
          200: "#9FBEB2",
          300: "#6E9C8C",
          400: "#3F7867",
          500: "#235B4C",
          600: "#1A493D",
          700: "#123D32",
          800: "#0D2E27",
          900: "#081F1A"
        },
        gold: {
          DEFAULT: "#C5A04A",
          50: "#FAF4E7",
          100: "#F1E6C8",
          200: "#E5D19B",
          300: "#D8BC6E",
          400: "#C5A04A",
          500: "#A9863A",
          600: "#86692D",
          700: "#634E21"
        },
        beige: {
          DEFAULT: "#F5F0E6",
          light: "#FBF8F1",
          dark: "#E8E0D0"
        },
        ink: "#10241F",
        muted: "#5B6B63"
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif"
        ],
        serif: [
          "Iowan Old Style",
          "Palatino Linotype",
          "Palatino",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif"
        ]
      },
      boxShadow: {
        card: "0 18px 40px -22px rgba(18, 61, 50, 0.35)",
        soft: "0 10px 30px -18px rgba(18, 61, 50, 0.25)",
        glow: "0 0 0 1px rgba(197, 160, 74, 0.35), 0 20px 50px -30px rgba(197,160,74,0.4)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.6s ease both",
        shimmer: "shimmer 1.6s infinite"
      }
    }
  },
  plugins: []
};

export default config;
