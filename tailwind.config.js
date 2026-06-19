/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0A0B',
          900: '#121110',
          800: '#15130F',
          700: '#1D1A14',
        },
        gold: {
          200: '#F1E2B3',
          300: '#E3C572',
          400: '#D4AF37',
          500: '#C9A227',
          600: '#A9831C',
          900: '#3E3009',
        },
        sage: {
          500: '#35513C',
          400: '#4A6D52',
        },
        bone: {
          100: '#F3EEE2',
          300: '#D8CFBA',
          500: '#A39A86',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      backgroundImage: {
        'star-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23C9A227' stroke-width='0.5' opacity='0.18'%3E%3Cpath d='M40 4 L48 28 L72 28 L52 42 L60 66 L40 52 L20 66 L28 42 L8 28 L32 28 Z'/%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
