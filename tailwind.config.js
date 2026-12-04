/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          espresso: '#3B2313',
          dark: '#331E10',
          ochre: '#A86519',
          ochreHover: '#8F5412',
          muted: '#6B5B4E',
          border: '#E5DFD6',
          headerBorder: '#E3DCD2',
          cream: '#FAF7F2',
          sageBg: '#F3EFE6',
          sageText: '#6D7A54',
          amberBg: '#F9EDE0',
          amberText: '#B26B22',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
