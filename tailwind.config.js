/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#0b1f3a', soft: '#475569' },
        ocean: { 50: '#eff8ff', 100: '#dbeefe', 200: '#bfe0fe', 400: '#5aaefc', 500: '#2b8cf2', 600: '#1670d8', 700: '#145aaf', 900: '#0b2a55' },
        leaf: { 400: '#34d399', 500: '#10b981', 600: '#059669' },
      },
      boxShadow: { card: '0 1px 2px rgba(11,31,58,.06), 0 8px 24px -12px rgba(11,31,58,.18)' },
      keyframes: { pop: { '0%': { transform: 'scale(.9)', opacity: 0 }, '100%': { transform: 'scale(1)', opacity: 1 } }, floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } } },
      animation: { pop: 'pop .25s ease-out', floaty: 'floaty 4s ease-in-out infinite' },
    },
  },
  plugins: [],
};
