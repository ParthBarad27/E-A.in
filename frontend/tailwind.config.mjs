/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', md: '1.5rem' },
      screens: { xl: '1200px' }
    },
    extend: {
      colors: {
        primary: { DEFAULT: '#c9cfcd', dark: '#9da8a2', light: '#eaf5ef' },
        secondary: '#39ff8e',
        accent: '#39ff8e',
        border: '#33443b',
        cyan: { 100: '#d8ffe9', 200: '#b3ffd2', 300: '#82ffb6', 400: '#39ff8e', 500: '#18c96b' },
        amber: { 100: '#eaf5ef', 200: '#d9e3de', 300: '#c9cfcd', 400: '#abbab2', 500: '#7e9086' }
      },
      fontFamily: {
        display: ['Bangers', 'Impact', 'sans-serif'],
        body: ['Bebas Neue', 'Arial Narrow', 'sans-serif']
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        glow: { '0%, 100%': { boxShadow: '0 0 10px rgba(57, 255, 142, 0.25)' }, '50%': { boxShadow: '0 0 24px rgba(57, 255, 142, 0.5)' } },
        'slide-up': { '0%': { transform: 'translateY(24px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        glow: 'glow 2.2s ease-in-out infinite',
        'slide-up': 'slide-up 0.45s ease-out both',
        'fade-in': 'fade-in 0.45s ease-out both',
        shimmer: 'shimmer 2s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
