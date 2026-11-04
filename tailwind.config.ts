import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8F7F3",
        ink: "#20201E",
        moss: "#C8D2BE",
        butter: "#F0E8B9",
        rose: "#E8D6D0"
      }
    }
  },
  plugins: []
};

export default config;
