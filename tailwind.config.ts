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
        base: "#080c10",
        surface: "#0c1217",
        "surface-2": "#0f161c",
        line: "#1c252e",
        "line-soft": "#161f27",
        ink: "#e8eef3",
        "ink-dim": "#9aa7b2",
        "ink-faint": "#5c6873",
        green: {
          DEFAULT: "#3ee99a",
          dim: "#1f6b4a",
          glow: "rgba(62,233,154,0.35)",
        },
        blue: {
          DEFAULT: "#4cb9ff",
          dim: "#1f4d6b",
          glow: "rgba(76,185,255,0.30)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1180px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-line": {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
        "flow": {
          "0%": { transform: "translateX(-120%)", opacity: "0" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateX(220%)", opacity: "0" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "blink": {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "pulse-line": "pulse-line 2.4s ease-in-out infinite",
        "flow": "flow 2.8s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
        "blink": "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
