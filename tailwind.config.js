/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        grape: "var(--grape)",
        bubble: "var(--bubble)",
        sky: "var(--sky)",
        mint: "var(--mint)",
        lemon: "var(--lemon)",
        ink: "var(--ink)",
        cherry: "var(--cherry)",
      },
      borderRadius: {
        blob: "var(--radius-blob)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        jelly: "var(--shadow-jelly)",
      },
      fontFamily: {
        display: ['"Cafe24Ssurround"', '"BMJUA"', '"Gmarket Sans"', "sans-serif"],
        body: ['"Pretendard Variable"', "Pretendard", "sans-serif"],
        data: ['"GmarketSansMedium"', '"IBM Plex Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
