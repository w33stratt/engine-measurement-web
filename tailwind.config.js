/** @type {import('tailwindcss').Config} */
module.exports = {
  purge: {
    content: ["./src/**/*.{html,ts}"],
  },
  content: [
    "./src/**/*.{css, scss}", 
    './src/**/*.{html,ts}',
    "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {
      backgroundImage:{
        'pattern-accent': "url('src/assets/images/drawer-accent.svg')",
      },
      backgroundPosition: {
        'top-4': 'left top 3.2rem'
      },
      spacing: {
        52: '13rem',
      },
      boxShadow:{
        'right-dark': '2px 0px 16px 0px rgba(0, 0, 0, 0.2)',
        'right-dark-md': '4px 0px 16px 0px rgba(0, 0, 0, 0.2)',
      },
      colors: {
        "dbx-blue": {
          50: "#EDF1F8",
          100: "#D7E1EF",
          200: "#B2C6E1",
          300: "#8AA7D1",
          400: "#658CC3",
          500: "#194066",
          600: "#375A8B",
          700: "#284267",
          800: "#1B2D46",
          900: "#0D1521",
        },
        "dbx-darkblue": {
        50: "#E2EDF8",
        100: "#C6DBF1",
        200: "#91BAE4",
        300: "#5896D5",
        400: "#2E73B8",
        500: "#205081",
        600: "#194066",
        700: "#13304E",
        800: "#0D2135",
        900: "#060F19"
        },
        "dbx-neutral": {
        50: "#FFFFFF",
        100: "#FCFCFD",
        200: "#F6F7F8",
        300: "#F3F4F6",
        400: "#EEEEF2",
        500: "#EBECF0",
        600: "#B3B7C6",
        700: "#7F859F",
        800: "#51566C",
        900: "#2A2C37"
        },
        "dbx-green": {
        50: "#EFFAE6",
        100: "#E0F4CC",
        200: "#BEE996",
        300: "#9FDE63",
        400: "#7FD430",
        500: "#60A222",
        600: "#4D831B",
        700: "#396114",
        800: "#253F0D",
        900: "#142207"
        },
        "dbx-seagreen": {
        50: "#DBFFF3",
        100: "#B3FFE5",
        200: "#6BFFCE",
        300: "#1FFFB4",
        400: "#00D18B",
        500: "#00875A",
        600: "#006B47",
        700: "#005236",
        800: "#003825",
        900: "#001911"
        },
        "dbx-orange": {
        50: "#FEEBE7",
        100: "#FCD4CA",
        200: "#FAA894",
        300: "#F77D5F",
        400: "#F5562E",
        500: "#DE350B",
        600: "#B42B09",
        700: "#831F06",
        800: "#571504",
        900: "#2C0A02"
        },
        "dbx-warning": {
        50: "#FFF4E5",
        100: "#FFE8CC",
        200: "#FFD199",
        300: "#FFBA66",
        400: "#FFA333",
        500: "#FF8B00",
        600: "#CC7000",
        700: "#995400",
        800: "#663800",
        900: "#331C00"
        },
        "dbx-pink": {
        50: "#FBEAF2",
        100: "#F6D0E2",
        200: "#EEA5C8",
        300: "#E576AC",
        400: "#DC478F",
        500: "#C82673",
        600: "#9F1E5C",
        700: "#781746",
        800: "#510F2F",
        900: "#270716"
        },
        "dbx-purple": {
        50: "#EEEDF8",
        100: "#DAD7EF",
        200: "#B9B2E1",
        300: "#958AD1",
        400: "#7062C1",
        500: "#5243AA",
        600: "#423587",
        700: "#322866",
        800: "#221B46",
        900: "#100D21"
        },
        "dbx-error": {
        50: "#FDF2F3",
        100: "#FAE5E7",
        200: "#F6CBCF",
        300: "#EFA9AF",
        400: "#E87D86",
        500: "#D82735",
        600: "#C22330",
        700: "#AD1F2B",
        800: "#931B25",
        900: "#5F1118"
        }
      },
      fontFamily: {
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [
    require('flowbite/plugin'),
    require("@tailwindcss/forms"), 
    require("@tailwindcss/typography")
  ],
}
