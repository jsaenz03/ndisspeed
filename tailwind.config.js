/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00509d',
        'primary-dark': '#003f88',
        'primary-deep': '#00296b',
        'accent-gold': '#ffd500',
        'accent-yellow': '#fdc500',
        'background-light': '#f6f6f8',
        'background-dark': '#111621',
        'neutral-text': '#1e293b',
        'neutral-muted': '#64748b'
      },
      fontFamily: {
        display: ['Lexend', 'sans-serif'],
        sans: ['Lexend', 'sans-serif']
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'spin': 'spin 1s linear infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}