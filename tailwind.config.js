/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#09090b',
          900: '#0f172a',
        },
        accent: {
          300: '#67e8f9',
          400: '#22d3ee',
        },
      },
      boxShadow: {
        focus: '0 0 0 3px rgba(34, 211, 238, 0.25)',
      },
    },
  },
  plugins: [],
};
