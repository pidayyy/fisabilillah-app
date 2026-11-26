/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandRed: '#9F1239',
        brandPink: '#FFE4E6',
        brandSoftPink: '#FFE4E6',
        deepRose: '#9F1239',
        softBlush: '#FFE4E6',
        deepSlate: '#0F172A',
        surface: '#F8FAFC',
      }
    },
  },
  plugins: [],
}
