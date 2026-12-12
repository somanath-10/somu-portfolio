
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { void: "#050507", graphite: "#0D0F14", frost: "#F5F7FA" },
      zIndex: { 0: 0, 10: 10, 20: 20, 30: 30, 50: 50 }
    }
  }
};
