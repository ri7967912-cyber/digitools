/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        purple: {
          DEFAULT: '#4F39F6',
          dark: '#3a27d4',
          light: '#7c6bf9',
          bg: '#f0eeff',
        },
        dark: '#101727',
        muted: '#627382',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ['light'],
  },
}
