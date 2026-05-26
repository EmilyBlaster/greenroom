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
        // Greenroom — bright color blocks on a clean warm base.
        bg: "#F0EEE7",
        ink: "#141312",
        "ink-soft": "#33312B",
        muted: "#5E5A4F",
        card: "#FCFBF6",
        line: "#E7E2D6",
        // Bright mint — the signature pop. "ink" is the dark text used on mint.
        green: {
          DEFAULT: "#35C878",
          ink: "#0B3F25",
          // deepened slightly (#1B8A50 -> #177A46) so accent labels and links
          // clear WCAG AA (4.5:1) on the warm bg. Signature mint is untouched.
          deep: "#177A46",
        },
        yellow: {
          DEFAULT: "#F5D23E",
          // dark gold for text on pale-yellow surfaces (AA on bg + card)
          ink: "#735715",
        },
        coral: "#FF6A45",
        // deeper terracotta for coral used as small text on light surfaces (AA)
        "coral-deep": "#B83C1A",
        // groundedness / eval signal palette
        ok: "#1B8A50",
        warn: "#B8861E",
        bad: "#D14A2E",
      },
      fontFamily: {
        sans: ["var(--font-public-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "26px",
        hero: "34px",
      },
      maxWidth: {
        reading: "42rem",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        rise: "rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        shimmer: "shimmer 1.4s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
