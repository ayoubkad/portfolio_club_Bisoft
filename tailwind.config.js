/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0e0d0a',
        surface: '#1a1710',
        surfaceSoft: '#262015',
        primary: '#f0e6d6',
        textBase: '#d4c4a8',
        accent: {
          300: '#d4a76a',
          400: '#c9944f',
          500: '#ad7c43',
          600: '#8b6032'
        },
        electric: '#c48a3d'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(173, 124, 67, 0.25), 0 22px 45px -24px rgba(14, 13, 10, 0.6)'
      }
    }
  },
  plugins: []
};
