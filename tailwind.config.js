/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#F6F5F2",
        card: "#FFFFFF",
        ink: "#191C20",
        slate: "#5C5F66",
        line: "#E8E6E1",
        amber: {
          DEFAULT: "#C77B1E",
          soft: "#FBF3E6",
          deep: "#A56315",
        },
        charcoal: "#1E2126",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Archivo", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(25,28,32,0.04), 0 8px 24px -12px rgba(25,28,32,0.12)",
        lift: "0 2px 4px rgba(25,28,32,0.05), 0 20px 40px -16px rgba(25,28,32,0.18)",
        glow: "0 12px 32px -10px rgba(199,123,30,0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
