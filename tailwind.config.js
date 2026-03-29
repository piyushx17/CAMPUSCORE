/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          blue: '#1D4ED8',
          bluedark: '#1E3A8A',
          bluelight: '#EFF6FF',
          green: '#16A34A',
          greendark: '#14532D',
          greenlight: '#F0FDF4',
          greenmed: '#DCFCE7',
        }
      }
    },
  },
  plugins: [],
}