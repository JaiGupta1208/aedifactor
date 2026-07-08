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
        ivory: "#FAF8F3",
        cream: "#FFFDF8",
        charcoal: "#1B1917",
        ink: "#12100E",
        sand: "#EFEAE0",
        linen: "#E7E0D3",
        gold: {
          DEFAULT: "#AD8B4E",
          light: "#C8AB78",
          dark: "#8C6F3C",
          whisper: "#F5EFE3",
        },
        plum: "#3E2A3A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(27, 25, 23, 0.04), 0 8px 24px rgba(27, 25, 23, 0.06)",
        lift: "0 2px 4px rgba(27, 25, 23, 0.05), 0 16px 40px rgba(27, 25, 23, 0.10)",
      },
      letterSpacing: {
        luxe: "0.18em",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
