// Rebuild from the site root after changing classes in any page:
// npx tailwindcss@3.4.17 -c tailwind/tailwind.config.js -i tailwind/input.css -o assets/site.css --minify
module.exports = {
  content: ['./*.html', './case-studies/*.html'],
  theme: {
    extend: {
      colors: { cream: '#FFFFFF', teal: '#00C7B7', gold: '#FF6B4A', dark: '#0E1E25' },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
    },
  },
};
