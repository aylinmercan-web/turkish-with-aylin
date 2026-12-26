/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: token('primary'),
          dark: token('primary-dark'),
        },
        accent: token('accent'),
        deep: '#0B3D45',
        petrol: '#0B5563',
        'accent-light': '#F7E8BC',
        gold: '#C9A24A',
        clay: '#B5563E',
        paper: '#FBF6E8',
        flag: '#C8102E',
        whatsapp: {
          DEFAULT: '#1E9E5A',
          dark: '#1A8A4F',
        },
        ink: token('ink'),
        muted: token('muted'),
        page: token('page'),
        card: token('card'),
        soft: token('soft'),
        mint: token('mint'),
        cream: token('cream'),
        line: token('line'),
        brand: token('brand'),
        hero: token('hero'),
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        script: ['Sacramento', 'cursive'],
      },
    },
  },
  plugins: [],
}
