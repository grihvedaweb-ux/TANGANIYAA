/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#6B4F0D',
          light: '#8A6612',
          dark: '#3F2F08',
        },
        black: {
          DEFAULT: '#12AFC5',
          soft: '#12AFC5',
          card: '#12AFC5',
          border: '#12AFC5',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
