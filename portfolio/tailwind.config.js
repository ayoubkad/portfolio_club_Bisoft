/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0908',
        surface: '#1c1810',
        surfaceSoft: '#2a2318',
        primary: '#f7efe0',
        textBase: '#e0d2b8',
        accent: {
          300: '#ebc07a',
          400: '#e0a850',
          500: '#c8923a',
          600: '#a87628'
        },
        electric: '#e09e3a'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(200, 146, 58, 0.35), 0 22px 45px -24px rgba(10, 9, 8, 0.7)',
        panel: '0 30px 70px -45px rgba(10, 9, 8, 0.8)'
      }
    }
  },
  plugins: []
};
