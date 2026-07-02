/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        turbo: '#E31937',
        turboDark: '#B7162D',
        turboLight: '#F6B0B4',
        turboBg: '#F3F3F3',
        turboBorder: '#E0E0E0',
        turboText: '#212121',
        turboMuted: '#8D8D8D',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.1)',
        cardHover: '0 10px 30px rgba(0,0,0,0.12)',
      },
      animation: {
        fadeIn: 'fadeIn 0.35s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
