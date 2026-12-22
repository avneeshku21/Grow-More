/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // Design tokens — all sourced from CSS variables in index.css
      colors: {
        brand: {
          bg:      '#0E0E16',
          surface: '#161622',
          primary: '#5541F8',
          accent:  '#7B6CF6',
          muted:   '#A0A0AC',
        },
      },
      fontFamily: {
        // Poppins for all headings, Inter for body text
        heading: ['Poppins', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}

