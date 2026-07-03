/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#0A0E0C",
        "bg-elevated": "#121815",
        primary: "#22E584",
        secondary: "#16C172",
        accent: "#7CFFB2",
        success: "#22C55E",
        "text-main": "#FFFFFF",
        "text-muted": "#9CA8A2",
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(circle at 20% 20%, rgba(34,229,132,0.22), transparent 40%), radial-gradient(circle at 80% 30%, rgba(22,193,114,0.18), transparent 40%), radial-gradient(circle at 50% 80%, rgba(124,255,178,0.14), transparent 40%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(34,229,132,0.35)",
        "glow-accent": "0 0 40px rgba(124,255,178,0.3)",
      },
      animation: {
        blob: "blob 12s infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
