import type { Config } from "tailwindcss";

/**
 * Brand colors matched to Provelopers-style agency UI.
 * Change here + app/globals.css together.
 */
export const brandColors = {
  purple: {
    50: "#F5F0FF",
    100: "#EDE4FF",
    500: "#6514C5",
    600: "#5101C9",
    700: "#471CBA",
    800: "#3A1599",
  },
  ink: {
    900: "#17161A",
    800: "#232226",
    700: "#3A3940",
    500: "#6B6A73",
    100: "#F5F5F7",
  },
  accent: {
    orange: "#FF8A3D",
    blue: "#3B82F6",
    green: "#22C55E",
    pink: "#F472B6",
    yellow: "#FBBF24",
  },
} as const;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: brandColors.purple,
        ink: brandColors.ink,
        accent: brandColors.accent,
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Poppins", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px rgba(23, 22, 26, 0.08)",
        card: "0 8px 30px rgba(81, 1, 201, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
