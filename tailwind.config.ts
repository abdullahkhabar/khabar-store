import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#090D19", panel: "#111A2D", brand: "#2563EB", violet: "#8B5CF6" },
    boxShadow: { glow: "0 12px 50px rgba(37,99,235,.22)" }
  }},
  plugins: []
};
export default config;
