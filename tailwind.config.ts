import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { aubergine: "#54248F", rose: "#E94E9B" } } },
  plugins: []
};
export default config;
