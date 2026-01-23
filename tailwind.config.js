/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#9c6b3d",
        secondary: "#f5f1ea",
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
        "fade-up": "fadeUp 0.8s ease-out both",
        "underline-reveal": "underlineReveal 0.6s ease-out both",
        "divider-reveal": "dividerReveal 0.8s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": {
            opacity: 0,
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0)",
          },
          underlineReveal: {
            "0%": { transform: "scaleX(0)" },
            "100%": { transform: "scaleX(1)" },
          },
          dividerReveal: {
            "0%": { transform: "scaleX(0)" },
            "100%": { transform: "scaleX(1)" },
          },
        },
      },
    },
  },
  plugins: [],
};
