import type { Config } from "tailwindcss";

// ─── Design tokens ────────────────────────────────────────────────
// Palette named after the studio's own materials, not generic swatches.
//   ink       — near-black backdrop, like a cutting table under low light
//   char      — panel surface, one step up from ink
//   parchment — body text / light surfaces (pattern paper, not cream-latte)
//   brass     — primary accent: pins, thimbles, tailor's brass ruler
//   rust      — secondary accent: basting thread, terracotta chalk
//   thread    — hairline / stitch color used for dash-array seams
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14110D",
        char: "#1D1A15",
        parchment: "#F3EEE2",
        brass: "#C9A227",
        rust: "#B5502D",
        thread: "#8A7F68",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "seam-dash":
          "repeating-linear-gradient(90deg, var(--tw-gradient-from) 0 6px, transparent 6px 12px)",
      },
    },
  },
  plugins: [],
};
export default config;
