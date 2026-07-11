/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10161C",
        canvas: "#F6F7F5",
        border: "#E4E6E1",
        muted: "#6B7280",
        "muted-bg": "#EEF0EC",
        accent: "#0E6E63",
        "accent-soft": "#E1F0EC",
        "accent-dark": "#0A4F47",
        amber: "#C77A1F",
        "amber-soft": "#FBF0DF",
        rose: "#B5423A",
        "rose-soft": "#FAEAE8",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 22, 28, 0.04), 0 1px 8px rgba(16, 22, 28, 0.04)",
      },
    },
  },
  plugins: [],
};
