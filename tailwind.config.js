/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
      },
      animation: { spinSlow: "spinSlow 18s linear infinite" },
      colors: {
        base: "#F4F6FA",
        card: "#FFFFFF",
        ink: "#0F1A2B",
        slate: "#52607A",
        line: "#E2E8F0",
        amber: {
          DEFAULT: "#1F5FA8",
          soft: "#E8F0FA",
          deep: "#17487F",
        },
        charcoal: "#0F1A2B",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Archivo", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,26,43,0.04), 0 8px 24px -12px rgba(15,26,43,0.12)",
        lift: "0 2px 4px rgba(15,26,43,0.05), 0 20px 40px -16px rgba(15,26,43,0.18)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
