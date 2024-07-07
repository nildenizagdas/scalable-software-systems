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
      height: {
        '16': '4rem',
        '20': '5rem',
      },
      width: {
        '16': '4rem',
        '20': '5rem',
      },
      spacing: {
        'custom1': '5.63rem', // Dropdown menu spacing mediumscreen
        'custom2': '0.63rem', // Dropdown menu spacing below mediumscreen
        'custom_timer' : '13rem',
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
