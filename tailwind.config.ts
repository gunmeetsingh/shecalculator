import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./client/src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          50: "hsl(339, 100%, 97%)",
          100: "hsl(339, 100%, 94%)",
          200: "hsl(339, 96%, 89%)",
          300: "hsl(339, 95%, 81%)",
          400: "hsl(339, 93%, 70%)",
          500: "hsl(339, 82%, 52%)",
          600: "hsl(339, 75%, 45%)",
          700: "hsl(339, 69%, 38%)",
          800: "hsl(339, 64%, 31%)",
          900: "hsl(339, 60%, 26%)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          50: "hsl(293, 100%, 97%)",
          100: "hsl(293, 100%, 94%)",
          200: "hsl(293, 96%, 87%)",
          300: "hsl(293, 95%, 76%)",
          400: "hsl(293, 86%, 64%)",
          500: "hsl(293, 69%, 49%)",
          600: "hsl(293, 74%, 42%)",
          700: "hsl(293, 75%, 35%)",
          800: "hsl(293, 71%, 29%)",
          900: "hsl(293, 67%, 24%)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          50: "hsl(186, 100%, 97%)",
          100: "hsl(186, 100%, 94%)",
          200: "hsl(186, 100%, 87%)",
          300: "hsl(186, 100%, 74%)",
          400: "hsl(186, 100%, 58%)",
          500: "hsl(186, 100%, 42%)",
          600: "hsl(186, 100%, 38%)",
          700: "hsl(186, 100%, 32%)",
          800: "hsl(186, 96%, 27%)",
          900: "hsl(186, 92%, 22%)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
