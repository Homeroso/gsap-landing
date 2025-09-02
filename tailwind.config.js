module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,css}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yellow: '#FFD600',
      },
      fontFamily: {
        serif: ['DM Serif Text', 'serif'],
        sans: ['Mona Sans', 'sans-serif'],
        'modern-negra': ['Modern negra', 'sans-serif'],
      },
    },
  },
  plugins: [],
};