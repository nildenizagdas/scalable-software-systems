module.exports = {
  content: ["./public/**/*.html", "./src/**/*.{vue,js,ts,jsx,tsx}"], // updated from `purge` to `content`
  darkMode: "media", // already correctly set to 'media'
  theme: {
    extend: {
      fontFamily: {
        krabby: ["KrabbyPatty", "sans-serif"],
      },
      height: {
        '16': '4rem',
        '20': '5rem',
      },
      width: {
        '16': '4rem',
        '20': '5rem',
      },
      spacing: {
        'custom_timer' : '13rem',
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
