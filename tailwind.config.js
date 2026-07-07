/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bungee: ['Bungee', 'cursive'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        background: '#09090b',
        surface: '#18181b',
        primary: '#3b82f6',
        text: '#f8fafc',
      }
    },
  },
  plugins: [],
}
