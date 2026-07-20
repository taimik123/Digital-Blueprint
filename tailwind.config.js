/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060a18',
          900: '#0a1228',
          800: '#0f1b3d',
          700: '#16244f',
          600: '#1e3168',
        },
        gold: {
          300: '#f5d98a',
          400: '#ecc757',
          500: '#e0b13a',
          600: '#c6941f',
          700: '#a8761a',
        },
        cream: {
          50: '#fffdf7',
          100: '#fbf4e3',
          200: '#f3e6c4',
          300: '#ead7a4',
        },
        ink: {
          900: '#0b0f1a',
          800: '#131a2b',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 30px -10px rgba(224,177,58,0.45)',
        deep: '0 30px 80px -20px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(224,177,58,0.25), 0 20px 60px -15px rgba(224,177,58,0.35)',
      },
      keyframes: {
        floatY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatYSlow: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1.5deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(224,177,58,0.5)' },
          '50%': { boxShadow: '0 0 0 18px rgba(224,177,58,0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        gradientShift: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        floatY: 'floatY 5s ease-in-out infinite',
        floatYSlow: 'floatYSlow 7s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        pulseGlow: 'pulseGlow 2.4s ease-out infinite',
        fadeUp: 'fadeUp 0.7s ease-out both',
        scaleIn: 'scaleIn 0.5s ease-out both',
        marquee: 'marquee 28s linear infinite',
        gradientShift: 'gradientShift 8s ease infinite',
      },
    },
  },
  plugins: [],
};
