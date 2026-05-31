/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#ebf0ff',
          200: '#d6e0ff',
          300: '#b3c7ff',
          400: '#85a4ff',
          500: '#4f75ff', // Vibrant premium blue
          600: '#2b4cff',
          700: '#1a32e0',
          800: '#1425b8',
          900: '#162391',
        },
        darkBg: '#090d16',      // Premium deep dark blue/black
        darkCard: '#111827',    // Sleek gray-900 card style
        darkCardLight: '#1f2937' // Sleek gray-800 card elements
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
