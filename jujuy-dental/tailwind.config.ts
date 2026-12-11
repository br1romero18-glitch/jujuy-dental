import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bone: "#FAF9F6",
        ink: "#18212B",
        brand: { DEFAULT: "#0F5C59", dark: "#0A423F", soft: "#E6F0EF" },
        sand: { DEFAULT: "#C9A55A", soft: "#F5EFE0" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(24,33,43,0.04), 0 12px 32px -12px rgba(24,33,43,0.10)",
        elevated: "0 20px 48px -18px rgba(15,92,89,0.18), 0 4px 16px -4px rgba(24,33,43,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
