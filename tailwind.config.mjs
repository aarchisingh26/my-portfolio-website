/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--rgb-bg) / <alpha-value>)",
        card: "rgb(var(--rgb-card) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--rgb-ink) / <alpha-value>)",
          secondary: "rgb(var(--rgb-ink-secondary) / <alpha-value>)",
          muted: "rgb(var(--rgb-ink-muted) / <alpha-value>)",
          hover: "rgb(var(--rgb-ink-hover) / <alpha-value>)",
        },
        subtitle: "rgb(var(--rgb-subtitle) / <alpha-value>)",
        line: {
          DEFAULT: "rgb(var(--rgb-line) / <alpha-value>)",
          strong: "rgb(var(--rgb-line-strong) / <alpha-value>)",
        },
        "on-ink": "rgb(var(--rgb-on-ink) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        content: "var(--content-width)",
      },
      spacing: {
        gutter: "var(--gutter)",
        section: "var(--section-gap)",
      },
      borderRadius: {
        card: "var(--radius-card)",
        tile: "var(--radius-tile)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
      },
    },
  },
  plugins: [],
};
