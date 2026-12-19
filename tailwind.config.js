/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#1E40AF',
          aqua: '#0EA5E9',
          sky: '#E0F2FE',
          ice: '#F0F9FF',
          accent: '#DC2626',
          'accent-hover': '#B91C1C',
          highlight: '#FACC15',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(30, 64, 175, 0.12)',
        card: '0 4px 20px -4px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 18px 36px -12px rgba(14, 165, 233, 0.24)',
        glow: '0 0 30px rgba(14, 165, 233, 0.3)',
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 1.5s infinite',
        'pulse-ring': 'pulseRing 2.2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.92)', opacity: '0.8' },
          '70%, 100%': { transform: 'scale(1.55)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
