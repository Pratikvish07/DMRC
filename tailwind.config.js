/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFF8FF',
          100: '#DBEEFF',
          500: '#208AEF',
          600: '#166BB5',
        },
      },
      boxShadow: {
        glow: '0 20px 80px rgba(32, 138, 239, 0.18)',
      },
    },
  },
  plugins: [],
};

