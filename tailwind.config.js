/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cyan: {
          nexora: '#00d4d8',
        },
        bg: '#edf3f7',
        'text-dark': '#0d1a2a',
        'text-mid': '#4a6070',
        'text-light': '#8aa0b0',
      },
      fontFamily: {
        rajdhani: ['"Rajdhani"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
        barlow: ['"Barlow Condensed"', 'sans-serif'],
      },
      keyframes: {
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        xPulse: {
          '0%': {
            textShadow:
              '0 0 4px rgba(0,212,216,0.2), 0 0 10px rgba(0,212,216,0.1)',
          },
          '50%': {
            textShadow:
              '0 0 22px #00d4d8, 0 0 50px rgba(0,212,216,0.8), 0 0 90px rgba(0,212,216,0.45)',
          },
          '100%': {
            textShadow:
              '0 0 4px rgba(0,212,216,0.2), 0 0 10px rgba(0,212,216,0.1)',
          },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        'fade-in-down': 'fadeInDown 0.7s ease 2.8s forwards',
        'fade-in': 'fadeIn 0.5s ease 3.1s forwards',
        'x-pulse': 'xPulse 2.4s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
