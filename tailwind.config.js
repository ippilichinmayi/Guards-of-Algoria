/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { display: ["Cinzel", "Georgia", "serif"] },
      colors: {
        parchment: { 100: "#fbefc9", 300: "#f1d58f", 500: "#d9ac55" },
        gold: { 300: "#f6d77a", 500: "#d9a441", 700: "#8a5a1c" },
        oak: { 700: "#3a2416", 800: "#2a1a10", 900: "#1b110a" },
      },
    },
  },
  plugins: [],
};
