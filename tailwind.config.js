/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Brand palette — change these five values to re-theme the whole site.
      colors: {
        cream: '#F6F1E7', // main page background
        sage: '#8FA68E', // headers, buttons, accents
        'sage-dark': '#7A9079', // button hover / darker accent
        forest: '#2F4A3A', // body text and footer
      },
      // Fonts loaded from Google Fonts in index.html.
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'], // headings
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'], // body
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
