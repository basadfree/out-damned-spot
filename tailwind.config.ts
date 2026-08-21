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
        paper: {
          DEFAULT: "oklch(0.965 0.012 82)",
          deep: "oklch(0.93 0.014 82)",
          card: "oklch(0.985 0.008 85)",
        },
        ink: {
          DEFAULT: "oklch(0.235 0.022 35)",
          soft: "oklch(0.42 0.025 40)",
          faint: "oklch(0.55 0.02 42)",
        },
        wine: {
          DEFAULT: "oklch(0.38 0.105 25)",
          deep: "oklch(0.31 0.095 25)",
          soft: "oklch(0.82 0.05 25)",
          mist: "oklch(0.9 0.03 25)",
        },
        moss: {
          DEFAULT: "oklch(0.42 0.07 155)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "bleed-1": "40px 0px 40px 0px",
        "bleed-2": "0px 35px 0px 35px",
        "bleed-3": "28px 28px 0px 28px",
      },
      boxShadow: {
        lift: "0 1px 2px oklch(0.2 0.02 35 / 0.06), 0 8px 24px oklch(0.2 0.02 35 / 0.08)",
      },
      transitionTimingFunction: {
        "luxe": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
      keyframes: {
        "drip-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
      animation: {
        "drip-slow": "drip-slow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;