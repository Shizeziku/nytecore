/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0A0B14",
        darkLight: "#1C1D2B",
        primary: "#6C4EF4",
        secondary: "#FF4E8C",
        accent: "#00E0C7",
        text: "#F0F2FF",
        textSecondary: "#A0A5C6",
      },
    },
  },
  plugins: [],
};