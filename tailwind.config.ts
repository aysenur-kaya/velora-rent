import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        foreground: "#ffffff",
        carbon: {
          50: '#2A2A2A',
          100: '#1A1A1A',
          200: '#111111',
          300: '#0A0A0A',
        },
        primary: {
          DEFAULT: '#ef4444',
          dark: '#dc2626',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-premium': 'linear-gradient(to right, #050505, #111111)',
      },
    },
  },
  plugins: [],
};
export default config;
