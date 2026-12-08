/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif']
      },
      colors: {
        brand: {
          navy: '#162344',
          navyLight: '#233563',
          coral: '#EB6753',
          coralHover: '#D8533F',
          gold: '#C89B3C',
          goldLight: '#E5BD63',
          teal: '#0D9488',
          slate: '#F8FAFC'
        }
      }
    }
  },
  plugins: []
};
