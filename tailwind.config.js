/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,md,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Runtime-theme tokens — values are CSS variables from src/styles/global.css,
        // so the light/dark toggle works without rebuilding utilities.
        // Usage: bg-background, text-foreground, text-muted, bg-surface, bg-surface-hover, border-border
        background: 'var(--bg)',
        foreground: 'var(--text)',
        muted: 'var(--text-muted)',
        surface: {
          DEFAULT: 'var(--surface)',
          hover: 'var(--surface-hover)',
        },
        border: 'var(--border)',
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        accent: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
      },
    },
  },
  plugins: [],
};
