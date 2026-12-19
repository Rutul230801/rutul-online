import type { Config } from "tailwindcss";

/**
 * Design tokens. Warm-white editorial palette, one muted-blue accent,
 * green reserved for "live / available" status only.
 * All text colours pass WCAG AA (4.5:1) on bg, bg2 and card.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FAFAF7", // page
        bg2: "#F3F2EE", // alternating band
        card: "#FFFFFF",
        ink: "#16181D", // headings, primary text
        body: "#3A3E46", // paragraphs
        mute: "#5A5F69", // secondary text
        dim: "#646973", // labels, captions
        line: "#E6E4DE",
        line2: "#D9D6CE",
        accent: "#2E4FA3",
        "accent-soft": "#EEF2FB",
        "accent-ink": "#22356E",
        live: "#1F8A5B",
        night: "#16181D", // contact band
        "night-2": "#1F2228",
        "night-line": "#30343C",
        "night-mute": "#A9AEB8",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { site: "1200px", prose: "68ch" },
      letterSpacing: { tightest: "-0.035em" },
      borderRadius: { card: "14px" },
    },
  },
  plugins: [],
};

export default config;
