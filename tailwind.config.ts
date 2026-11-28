import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F5F9FF",
          ink: "#0F2342",
          muted: "#51607A",
          blue: "#2563EB",
          "blue-dark": "#1D4ED8",
          teal: "#14B8A6",
          "teal-dark": "#0F766E",
          border: "#E3ECF8",
          card: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      borderRadius: {
        "card-sm": "16px",
        "card-md": "20px",
        "card-lg": "24px",
        "card-xl": "32px",
        "card-2xl": "36px",
        "card-3xl": "40px",
      },
      boxShadow: {
        card: "0 12px 40px rgba(15, 35, 66, 0.08)",
        "card-heavy": "0 30px 70px rgba(15, 35, 66, 0.20)",
        "btn-primary": "0 12px 28px rgba(37, 99, 235, 0.30)",
        "pill-floating": "0 16px 40px rgba(15, 35, 66, 0.18)",
        "orb-teal": "0 18px 36px rgba(20, 184, 166, 0.45)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #2563EB, #14B8A6)",
        "gradient-btn": "linear-gradient(90deg, #2563EB, #1D4ED8)",
        "gradient-dark-band": "linear-gradient(135deg, #0F2342, #1E3A8A)",
      },
    },
  },
  plugins: [],
};

export default config;
