/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: '#09090f',
        surface: '#111118',
        'border-color': '#1e1e2a',
        gold: '#c9a96e',
        'gold-dim': '#8a6f42',
        text: '#ede9e0',
        muted: '#7a7585',
      },
      fontFamily: {
        serif: ['"Cormorant Garant"', 'serif'],
        sans: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
