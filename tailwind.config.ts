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
        neon: {
          purple: "#7b2ff7",
          violet: "#f107a3",
          pink: "#ff006e",
        },
      },
      backgroundImage: {
        "gradient-neon": "linear-gradient(135deg, #7b2ff7 0%, #f107a3 100%)",
        "gradient-neon-hover": "linear-gradient(135deg, #8b3fff 0%, #ff1183 100%)",
      },
      boxShadow: {
        "neon-purple": "0 0 20px rgba(123, 47, 247, 0.5), 0 0 40px rgba(123, 47, 247, 0.3)",
        "neon-violet": "0 0 20px rgba(241, 7, 163, 0.5), 0 0 40px rgba(241, 7, 163, 0.3)",
        "neon-glow": "0 0 30px rgba(123, 47, 247, 0.6), 0 0 60px rgba(241, 7, 163, 0.4)",
        "glass": "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;

