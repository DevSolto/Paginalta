/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#F8F7F4",
        navy: { DEFAULT: "#1B3A6B", deep: "#142E54" },
        green: { DEFAULT: "#2D6A4F", dark: "#235540", light: "#6EE7A0" },
        ink: "#1C1C1C",
        muted: "#6B7280",
        line: "#E6E3DC",
        neon: "#E7F94E",
      },
      fontFamily: {
        serif: ["var(--font-syne)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      maxWidth: { wrap: "1180px" },
      borderRadius: { r: "18px", "r-lg": "26px" },
      boxShadow: {
        sm2: "0 1px 2px rgba(28,28,28,.04), 0 8px 24px -16px rgba(28,28,28,.18)",
        md2: "0 2px 6px rgba(28,28,28,.05), 0 24px 50px -30px rgba(27,58,107,.35)",
        lg2: "0 30px 70px -40px rgba(27,58,107,.45)",
      },
      transitionTimingFunction: {
        ease2: "cubic-bezier(.22,.61,.36,1)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(-10px) rotate(-2deg)" },
          "50%": { transform: "translateY(12px) rotate(2deg)" },
        },
        floatB: {
          "0%,100%": { transform: "translateY(-6px)" },
          "50%": { transform: "translateY(8px)" },
        },
        spin360: { to: { transform: "rotate(360deg)" } },
        underline: { to: { transform: "scaleX(1)" } },
        drift: {
          "0%,100%": { transform: "translateY(-14px) rotate(-3deg)" },
          "50%": { transform: "translateY(16px) rotate(3deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        spin360: "spin360 26s linear infinite",
      },
    },
  },
  plugins: [],
};
