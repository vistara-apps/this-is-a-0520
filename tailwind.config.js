/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(222, 87%, 55%)',
        accent: 'hsl(180, 65%, 45%)',
        background: 'hsl(210, 36%, 96%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(222, 47%, 11%)',
        'text-secondary': 'hsl(210, 40%, 42%)',
        'dark-bg': 'hsl(220, 13%, 9%)',
        'dark-surface': 'hsl(220, 13%, 14%)',
        'dark-border': 'hsl(220, 13%, 22%)',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 40%, 2%, 0.08)',
        'modal': '0 8px 24px hsla(220, 40%, 2%, 0.12)',
      },
    },
  },
  plugins: [],
}