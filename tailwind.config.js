/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1a1a1a",
        muted: "#6b7280",
        paper: "#ffffff"
      },
      boxShadow: {
        soft: "0 8px 32px rgba(0, 0, 0, 0.08)",
        card: "0 4px 24px rgba(0, 0, 0, 0.05)"
      },
      backdropBlur: {
        xs: '2px',
      }
    }
  },
  plugins: []
};