module.exports = {
  content: ["./public/**/*.html", "./src/**/*.{vue,js,ts,jsx,tsx}"], // updated from `purge` to `content`
  darkMode: "media", // already correctly set to 'media'
  theme: {
    extend: {
      colors: {
        'custom-color': '#fff6e9',
      },
      fontFamily: {
        krabby: ["KrabbyPatty", "sans-serif"],
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
