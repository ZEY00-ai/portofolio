/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#18181B',
        muted: '#52525B',
        line: '#D4D4D8',
        paper: '#F8F9FA',
        soft: '#F1F3F5',
        accent: '#2563EB',
        pink: { folder: '#FBCFE8' },
        peach: { folder: '#FED7AA' },
        sky: { folder: '#BAE6FD' },
        lime: { folder: '#D9F99D' },
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Geist Mono"', 'monospace'],
        script: ['"Great Vibes"', 'cursive'],
      },
    },
  },
  plugins: [],
}