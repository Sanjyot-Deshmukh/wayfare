/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F1C2E",
          light: "#182B45",
        },
        paper: "#FAF6EE",
        teal: {
          DEFAULT: "#1E6E62",
          dark: "#154F46",
          light: "#2C8B7C",
        },
        ochre: {
          DEFAULT: "#C99A3B",
          light: "#E0B65E",
        },
        coral: "#D9603B",
        charcoal: "#1A1A1A",
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        body: ['"Inter"', "sans-serif"],
        mono: ['"Space Mono"', "monospace"],
      },
      backgroundImage: {
        perforate:
          "repeating-linear-gradient(to right, transparent, transparent 6px, rgba(15,28,46,0.25) 6px, rgba(15,28,46,0.25) 8px)",
      },
    },
  },
  plugins: [],
}
