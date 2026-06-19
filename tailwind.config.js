/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0eeff',
          100: '#e4e0ff',
          200: '#ccc5ff',
          300: '#a99aff',
          400: '#8264ff',
          500: '#6344f5',
          600: '#5330eb',
          700: '#4525cc',
          800: '#3a20a6',
          900: '#2d1b4e',
          950: '#1c1c2e',
        },
        sage: {
          50:  '#f4f7f4',
          100: '#e6ede6',
          200: '#cddcce',
          300: '#a8c2a9',
          400: '#7da37f',
          500: '#5a8a5d',
          600: '#466f49',
          700: '#38583b',
          800: '#2e4730',
          900: '#263b28',
        },
        coral: {
          50:  '#fff5f2',
          100: '#ffe8e2',
          200: '#ffd0c5',
          300: '#ffad9a',
          400: '#ff7d60',
          500: '#f85533',
          600: '#e53a18',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
        'nav': '0 -1px 0 rgba(0,0,0,0.06), 0 -4px 24px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
};
