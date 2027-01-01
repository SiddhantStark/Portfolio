import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        foreground: "var(--fg)",
        muted: "var(--muted)",
        success: "var(--success)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
          soft: "var(--accent-soft)",
          "soft-fg": "var(--accent-soft-fg)",
          foreground: "var(--accent-fg)",
        },
        lavender: {
          DEFAULT: "var(--lavender)",
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        "about-intro": ["var(--font-open-sans)", "system-ui", "sans-serif"],
        "about-school": ["var(--font-caveat)", "cursive"],
        "about-college": ["var(--font-source-code-pro)", "monospace"],
        "about-career": ["var(--font-bitter)", "serif"],
        "about-interests": ["var(--font-indie-flower)", "cursive"],
        "about-gym": ["var(--font-handlee)", "cursive"],
        "about-pop": ["var(--font-playpen-sans)", "sans-serif"],
        "about-places": ["var(--font-shantell-sans)", "cursive"],
      },
      animation: {
        "orbit-slow": "spin 24s linear infinite",
        "orbit-medium": "spin 16s linear infinite reverse",
        "orbit-fast": "spin 10s linear infinite",
        "lavender-shine": "lavender-shine 6s ease-in-out infinite",
      },
      keyframes: {
        "lavender-shine": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
