import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F2F0E9",
          soft: "#E6E3D8",
          line: "rgba(21,22,15,0.2)",
        },
        ink: {
          DEFAULT: "#15160F",
          dim: "#66655A",
          mute: "#9B998C",
        },
        accent: {
          DEFAULT: "#17643B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        riseIn: {
          from: { transform: "translateY(108%)" },
          to: { transform: "translateY(0)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        riseIn: "riseIn .9s cubic-bezier(.22,1,.36,1) both",
        blink: "blink 1.1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
