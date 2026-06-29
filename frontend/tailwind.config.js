/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f3f7ff',
          100: '#e7edff',
          500: '#5b7cff',
          600: '#4e6df2',
          700: '#3f59ce',
          900: '#1f2d57',
        },
      },
      boxShadow: {
        glow: '0 0 60px rgba(91, 124, 255, 0.25)',
      },
    },
  },
  plugins: [],
};
