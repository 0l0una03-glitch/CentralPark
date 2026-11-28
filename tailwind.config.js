/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#183c30",
        cream: "#f7f5ef",
        gold: "#b8945e",
      },
    },
  },
  plugins: [],
};
