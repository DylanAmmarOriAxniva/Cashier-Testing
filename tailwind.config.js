/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E8956D",
        "primary-light": "#F5C4A8",
        secondary: "#7BAE8E",
        bg: "#FDF8F3",
        surface: "#FFFFFF",
        "surface-2": "#FAF4EE",
        text: "#3D2B1F",
        "text-muted": "#9B8577",
        border: "#EDE0D4",
        success: "#6BAF7A",
        warning: "#F0B429",
        danger: "#E05C5C",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1rem",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        heading: ["Playfair Display", "serif"],
      },
      boxShadow: {
        soft: "0 6px 20px rgba(232, 149, 109, 0.12)",
      },
    },
  },
  plugins: [],
};
