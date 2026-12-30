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
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        accent:  "var(--accent)",
        secondary: "var(--secondary)",
        granite: "#5F6062",
      },
      maxWidth: {
        content: "700px",
      },
    },
  },
  plugins: [],
};

export default config;
