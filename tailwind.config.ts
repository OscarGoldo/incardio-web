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
        medical: {
          50:  "#f0f9fb",
          100: "#d0eef5",
          200: "#a6dcea",
          300: "#6ec5da",
          400: "#3aadc8",
          500: "#1D7F99",
          600: "#186f86",
          700: "#135a6e",
          800: "#0e4457",
          900: "#093040",
        },
        heart: {
          50:  "#fdf2f2",
          100: "#fde4e4",
          200: "#fbc9c9",
          300: "#f79898",
          400: "#ef5555",
          500: "#C62220",
          600: "#a91d1c",
          700: "#8a1716",
          800: "#6c1211",
          900: "#500e0d",
        },
        sky: {
          50:  "#f0f9fd",
          100: "#d8eef8",
          200: "#b2ddf1",
          300: "#89CBE6",
          400: "#5db3d7",
          500: "#3c9cc5",
        },
        neutral: {
          50:  "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
