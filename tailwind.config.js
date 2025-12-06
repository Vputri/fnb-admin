/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E07A5F', // Terracotta Orange
        secondary: '#3D405B', // Deep Charcoal (Admin Dominant)
        accent: '#81B29A', // Sage Green
        neutral: {
          light: '#F4F1DE', // Oat/Warm White
          DEFAULT: '#FFFFFF',
          dark: '#1A1A1A',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

