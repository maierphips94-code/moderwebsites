/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink:          "#0A0A0A",
        paper:        "#FAFAF8",
        surface:      "#F2F0EB",
        muted:        "#6B7280",
        sage:         "#2C4A3E",
        "sage-light": "#EBF2EE",
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "system-ui", "sans-serif"],
        body:    ["Barlow", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
