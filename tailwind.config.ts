import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trend-Radar Premium Palette
        navy: {
          DEFAULT: "#0a0f1f",
          50: "#1a2138",
          100: "#151b30",
          200: "#111729",
          300: "#0d1322",
          400: "#0a0f1f",
          500: "#070b18",
          600: "#050810",
        },
        cyan: {
          DEFAULT: "#22d3ee",
          glow: "#06b6d4",
        },
        electric: {
          DEFAULT: "#3b82f6",
          deep: "#2563eb",
        },
        neon: {
          DEFAULT: "#ec4899",
          pink: "#f472b6",
        },
        border: "rgba(148, 163, 184, 0.12)",
        input: "rgba(148, 163, 184, 0.16)",
        ring: "#22d3ee",
        background: "#0a0f1f",
        foreground: "#e2e8f0",
        muted: {
          DEFAULT: "#1a2138",
          foreground: "#94a3b8",
        },
        card: {
          DEFAULT: "#111729",
          foreground: "#e2e8f0",
        },
        primary: {
          DEFAULT: "#22d3ee",
          foreground: "#06121a",
        },
        secondary: {
          DEFAULT: "#3b82f6",
          foreground: "#f8fafc",
        },
        accent: {
          DEFAULT: "#ec4899",
          foreground: "#1a0a12",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#fef2f2",
        },
        success: {
          DEFAULT: "#34d399",
          foreground: "#052e1f",
        },
        warning: {
          DEFAULT: "#fbbf24",
          foreground: "#2a1a02",
        },
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,0.25), 0 0 24px -4px rgba(34,211,238,0.45)",
        "glow-pink": "0 0 0 1px rgba(236,72,153,0.25), 0 0 24px -4px rgba(236,72,153,0.4)",
        card: "0 8px 30px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "radar-sweep": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "ping-slow": {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "75%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "radar-sweep": "radar-sweep 4s linear infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        "ping-slow": "ping-slow 3s cubic-bezier(0,0,0.2,1) infinite",
        "fade-up": "fade-up 0.5s ease-out both",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
