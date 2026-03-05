/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'rohan-gold': '#c49b3f',
        'rohan-dark': '#111827',
        'rohan-light': '#f9fafb',
      },
    },
  },
  plugins: [],
}

