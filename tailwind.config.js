/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0b1020',
        panel: '#11182d',
        accent: '#4f8cff',
      },
      boxShadow: {
        glass: '0 12px 50px rgba(0,0,0,0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
};
