import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: "#f4eee4",
        cream: "#fffaf4",
        pine: "#23423a",
        moss: "#6d856a",
        ember: "#c97b5c",
        plum: "#6d5a70",
        ink: "#1f2937"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(35, 66, 58, 0.12)"
      },
      borderRadius: {
        card: "28px"
      }
    }
  },
  plugins: []
};

export default config;
