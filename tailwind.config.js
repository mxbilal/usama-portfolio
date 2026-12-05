/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
      },
      animation: { spinSlow: "spinSlow 24s linear infinite" },
      colors: {
        base: "#F5F2EB",
        surface: "#EDE8DD",
        card: "#FFFFFF",
        ink: "#141918",
        slate: "#525B58",
        line: "#DDD6C7",
        forest: {
          DEFAULT: "#0F4C3A",
          soft: "#E5EFEA",
          deep: "#093326",
        },
        terracotta: {
          DEFAULT: "#C45D2C",
          soft: "#FAEDE6",
          deep: "#9B431A",
        },
        charcoal: "#141918",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,25,24,0.05), 0 12px 32px -16px rgba(20,25,24,0.12)",
        lift: "0 4px 12px rgba(20,25,24,0.08), 0 28px 56px -20px rgba(20,25,24,0.22)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
