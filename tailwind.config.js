module.exports = {
  content: ["./src/**/*.{astro,html,js}"],
  theme: {
    extend: {
      keyframes: {
        slideInDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        slideInDown: 'slideInDown 1s ease-out',
      },
    },
  },
  plugins: [],
};
