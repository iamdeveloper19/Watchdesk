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
        desk: {
          dark: '#1c1917',
          wood: '#3b2414',
          walnut: '#2c1810',
          oak: '#4a2e1b',
          brass: '#d4af37',
          bronze: '#8c6239',
          leather: '#231b15',
          cream: '#fdfbf7',
          paper: '#fcf8ee',
        }
      },
      boxShadow: {
        'drawer': '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
        'handle': 'inset 0 2px 4px rgba(255, 255, 255, 0.4), 0 4px 6px rgba(0, 0, 0, 0.6)',
        'slot': 'inset 0 3px 6px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.1)',
        'card-shelf': '0 12px 24px -4px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
      },
      backgroundImage: {
        'wood-grain': 'linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.08) 50%, rgba(255,255,255,0.03) 100%)',
        'drawer-front': 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.25) 100%)',
      }
    },
  },
  plugins: [],
}
