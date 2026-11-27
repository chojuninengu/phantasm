/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          900: "#090a0f",
          800: "#10121a",
          700: "#181c28",
          600: "#222738",
        },
        ectoplasm: {
          emerald: "#10b981",
          amber: "#f59e0b",
          crimson: "#ef4444",
          violet: "#8b5cf6",
        },
      },
    },
  },
  plugins: [],
};
