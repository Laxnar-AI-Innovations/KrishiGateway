import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mist: "#f3fbf5",
        mint: "#d9f5e1",
        leaf: "#2f9e57",
        "leaf-dark": "#176b38",
        ink: "#14301f",
        clay: "#c9842a",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        lift: "0 22px 50px -28px rgba(23, 107, 56, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
