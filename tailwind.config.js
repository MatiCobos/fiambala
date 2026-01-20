/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#9c6b3d",
        secondary: "#f5f1ea", // ahora sí Tailwind reconoce bg-secondary
      },
      animation: {
        "bounce-slow": "bounce 2s infinite", // para el botón de WhatsApp
      },
    },
  },
  plugins: [],
};
