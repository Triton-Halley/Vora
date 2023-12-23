/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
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

      backgroundColor:{
        "background-overlay":"rgba(0,0,0,0.5)"
      }
    },
  },
  plugins: [],
}