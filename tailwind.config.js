export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
        vibes: ["Moon Dance", "cursive"], // ✅ change here
      },
      colors: {
        primary: "#c40000",
        lightGray: "#f5f5f5",
      },
    },
  },
  plugins: [],
};