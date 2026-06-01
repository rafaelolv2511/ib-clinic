import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial IB Clinic (extraída do logo)
        gold: {
          light: "#E4BC6C",
          DEFAULT: "#D6AC64",
          dark: "#C89448",
        },
        brown: {
          DEFAULT: "#452A18",
          soft: "#6B5848",
          mute: "#8A7864",
        },
        cream: {
          DEFAULT: "#EFE6D5",
          deep: "#E4D7C0",
          card: "#FBF8F2",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
