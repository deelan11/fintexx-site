/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#09090b',
        accent: '#6366f1',
        glow: '#22d3ee',
        surface: '#18181b',
        muted: '#a1a1aa',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Clash Display', 'sans-serif'],
      },
      keyframes: {
        heroGlow: {
          '0%, 100%': {
            opacity: '0.35',
            transform: 'translate(-50%, -50%) scale(1)',
          },
          '50%': {
            opacity: '0.6',
            transform: 'translate(-50%, -50%) scale(1.06)',
          },
        },
      },
      animation: {
        heroGlow: 'heroGlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
