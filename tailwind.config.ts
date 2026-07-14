// Design tokens for the entire site — colors, type scale, gradients, and
// easing curves all live here. Change a value once, it updates everywhere
// it's used via Tailwind's `bg-canvas`, `text-muted`, `ease-premium`, etc.
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#0B0B0B",
        card: "#171717",
        card2: "#1D1D1D",
        line: "#262626",
        ink: "#FFFFFF",
        muted: "#9A9A9A",
        // Was #616161 — measured ~3.5:1 against canvas, fails WCAG AA (4.5:1)
        // for the real information it's used on (timecodes, captions).
        // #7A7A7A clears AA while staying visibly dimmer than `muted`.
        faint: "#7A7A7A",
        blue: {
          DEFAULT: "#3E7BFA",
          soft: "#2E6FFF",
        },
        violet: {
          DEFAULT: "#8B5CF6",
          soft: "#7C3AED",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3.2rem, 7vw, 8rem)", { lineHeight: "0.96", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.4rem, 4.8vw, 5rem)", { lineHeight: "1.0", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.8rem, 3vw, 3rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        tightest: "-0.04em",
        label: "0.18em",
      },
      backgroundImage: {
        "spark-gradient": "linear-gradient(90deg, #3E7BFA 0%, #8B5CF6 100%)",
        "spark-radial": "radial-gradient(circle at 50% 0%, rgba(62,123,250,0.16), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(62,123,250,0.35)",
        "glow-violet": "0 0 60px -12px rgba(139,92,246,0.35)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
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
