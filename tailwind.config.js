export default {
  content: ["./index.html","./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: { sbd: { yellow: "#FFCC00", black: "#000000" } },
      boxShadow: { soft: "0 10px 20px rgba(0,0,0,.06), 0 3px 6px rgba(0,0,0,.08)" }
    }
  },
  plugins: [],
}
