/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        emerald: {
          50: "#ecfdf5",
          500: "#10b981",
          600: "#059669",
        },
        slate: {
          850: "#152033",
          900: "#0f172a",
        },
      },
    },
  },
  plugins: [],
};