import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#000000",
        gold: {
          DEFAULT: "#D4AF37",
          champagne: "#F5E6C5",
          cream: "#FFECAA",
          amber: "#FFDE32",
        },
        positive: "#01BD0A",
        negative: "#E84033",
        glass: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "Sora", "sans-serif"],
        outfit: ["var(--font-outfit)", "Outfit", "sans-serif"],
        inter: ["var(--font-inter-tight)", "Inter Tight", "sans-serif"],
        poppins: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      boxShadow: {
        "hero-pill": "0 0 10px 0 rgba(255, 255, 255, 0.5)",
        "cta-glow": "0 0 10px 0 rgba(255, 255, 255, 0.25)",
        "card-light": "0 4px 20px 0 rgba(0, 0, 0, 0.1)",
        "card-light-hover": "0 20px 25px -5px rgba(0, 0, 0, 0.102)",
        "mentor-badge": "0 0 10px 0 rgba(0, 0, 0, 0.254)",
      },
      borderRadius: {
        pill: "50px",
        hero: "20px",
        card: "16px",
        mentor: "24px",
      },
    },
  },
  plugins: [],
};

export default config;
