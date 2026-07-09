import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        tiktok: {
          pink: "#FE2C55",
          cyan: "#25F4EE",
          dark: "#010101",
        },
      },
    },
  },
  plugins: [],
};

export default config;
