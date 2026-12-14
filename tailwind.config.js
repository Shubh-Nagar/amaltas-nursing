/** Same theme as the original Tailwind CDN config, so every class renders identically. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        forest: {
          DEFAULT: '#14502E',
          900: '#0E3A21',
          800: '#17442A',
          700: '#1A6B3C',
          600: '#1F9D4F',
          500: '#3DBE6C',
        },
        gold: { DEFAULT: '#F6E005', light: '#FBED5B' },
        ivory: { DEFAULT: '#F7F5EC', paper: '#FBFAF3' },
        slate: '#56685B',
      },
    },
  },
  plugins: [],
};
