/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50:  '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
      },
      borderRadius: {
        DEFAULT: '6px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '14px',
        '2xl': '18px',
        '3xl': '24px',
        '4xl': '32px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-md': '0 4px 16px 0 rgb(0 0 0 / 0.08)',
        'float': '0 2px 16px 0 rgb(0 0 0 / 0.08), 0 8px 32px 0 rgb(0 0 0 / 0.10)',
        'float-green': '0 8px 24px 0 rgb(5 150 105 / 0.28)',
        'sheet': '0 -2px 16px 0 rgb(0 0 0 / 0.06), 0 -8px 40px 0 rgb(0 0 0 / 0.10)',
      },
    },
  },
  plugins: [],
}
