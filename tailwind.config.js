// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // ensure all components are scanned
  ],
  theme: {
    extend: {
      fontFamily: {
        // Custom font family
        sans: ['Roboto', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
  ],  
};
