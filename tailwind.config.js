/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#1f2a37',
        accent: '#1f6f78',
        accentDark: '#185a61',
        paper: '#f7f8fa',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(31, 42, 55, 0.08)',
      },
    },
  },
  plugins: [],
}
