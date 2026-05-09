import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0F",
        surface: "#12121A",
        accent: "#6C63FF",
        "accent-hover": "#8B84FF",
        success: "#22D3A5",
        warning: "#F5A623",
        danger: "#F05252",
        "text-primary": "#F0F0F8",
        "text-secondary": "#8888AA",
        "text-muted": "#4A4A6A",
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      animation: {
        shimmer: "shimmer 1.8s infinite linear",
        "fade-slide-up": "fadeSlideUp 0.4s ease-out forwards",
        "spin-slow": "spin 1.2s linear infinite",
        shake: "shake 0.5s ease-in-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
        fadeSlideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-8px)" },
          "40%": { transform: "translateX(8px)" },
          "60%": { transform: "translateX(-5px)" },
          "80%": { transform: "translateX(5px)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
