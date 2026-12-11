/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1220',
          light: '#111B2E',
          lighter: '#16233B',
          border: '#1E2C47',
        },
        ivory: {
          DEFAULT: '#F5F1E8',
          muted: '#C4BFB4',
          subtle: '#9C978B',
        },
        gold: {
          DEFAULT: '#C9A961',
          hover: '#D6B976',
          muted: '#A68846',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.16em',
      },
    },
  },
  plugins: [],
};
