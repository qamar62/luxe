/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fdf6f3",
          100: "#fbeae4",
          200: "#f6d2c6",
          300: "#efb09b",
          400: "#e58a6e",
          500: "#d96a4a",
        },
        rose: {
          DEFAULT: "#e8b4b8",
          deep: "#c98a8f",
        },
        gold: {
          light: "#e6c98f",
          DEFAULT: "#c9a24b",
          dark: "#a8842f",
        },
        ivory: "#fbf7f2",
        charcoal: "#3a302c",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 50px -20px rgba(168, 132, 47, 0.25)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
