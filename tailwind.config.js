/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        geist: ['Geist Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#FFFBF6',
        dark: '#1E1E1E',
        amber: '#F8A809',
        orange: '#FF9900',
        sand: '#E9DCC4',
      },
    },
  },
  plugins: [],
}
