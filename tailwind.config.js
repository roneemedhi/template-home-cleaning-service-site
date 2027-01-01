/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Brand palette — change these five values to re-theme the whole site.
      colors: {
        cream: '#F6F1E7', // main page background
        sage: '#47634D', // headers, buttons, accents
        'sage-dark': '#38503E', // button hover / darker accent
        forest: '#2F4A3A', // body text and footer
      },
      // System font stacks, no external font host (CSP).
      fontFamily: {
        serif: ['"Georgia"', 'Georgia', 'serif'], // headings
        sans: ['"system-ui"', 'system-ui', 'sans-serif'], // body
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
