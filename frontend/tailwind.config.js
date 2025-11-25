/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        metal: ['Metal Mania', 'cursive'],
        outfit: ['Outfit', 'sans-serif'],
      },
      colors: {
        rock: {
          dark: '#1a1a1a',
          red: '#dc2626',
          gold: '#fbbf24',
        }
      }
    },
  },
  plugins: [],
}

