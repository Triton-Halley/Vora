const flowbite = require("flowbite-react/tailwind");
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    flowbite.content(),
  ],
  prefix: "",
  theme: {
    extend: {
      colors: {
        primary: "#5c54a0",
        secondary: "#d5caa4",
        accent: "#3DC7F5",
        background: "#f5f4fa",
        text: "#06050c",
      },

      backgroundColor: {
        "background-overlay": "rgba(0,0,0,0.5)"
      }
    },
  },

  plugins: [
    flowbite.plugin(),
  ],
}