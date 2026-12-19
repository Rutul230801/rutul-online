import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0D10",
        bg2: "#11151B",
        card: "#151A21",
        ink: "#F4F5F7",
        soft: "#C9CDD4",
        mute: "#9299A5",
        dim: "#5B6270",
        accent: "#A5B4FC",
        warm: "#F5C08A",
        line: "rgba(255,255,255,0.08)",
        line2: "rgba(255,255,255,0.14)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { site: "1240px" },
      letterSpacing: { tightest: "-0.035em" },
    },
  },
  plugins: [],
};

export default config;
