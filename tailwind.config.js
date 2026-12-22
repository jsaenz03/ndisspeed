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
      fontSize: {
        'fluid-hero': ['clamp(1.625rem, 1.05rem + 2.3vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'fluid-section': ['clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'fluid-card': ['clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)', { lineHeight: '1.3' }]
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'menu-in': 'menuIn 0.18s ease-out',
        'spin': 'spin 1s linear infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        menuIn: {
          '0%': { opacity: '0', transform: 'translateY(-6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
