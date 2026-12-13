/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--ssp-primary) / <alpha-value>)',
          hover:   'rgb(var(--ssp-primary-hover) / <alpha-value>)',
          light:   'rgb(var(--ssp-primary-light) / <alpha-value>)',
        },
        background: 'rgb(var(--ssp-bg) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--ssp-surface) / <alpha-value>)',
          card:    'rgb(var(--ssp-surface-card) / <alpha-value>)',
          light:   'rgb(var(--ssp-surface-light) / <alpha-value>)',
          lighter: 'rgb(var(--ssp-surface-lighter) / <alpha-value>)',
        },
        border: 'rgb(var(--ssp-border) / <alpha-value>)',
        text: {
          DEFAULT: 'rgb(var(--ssp-text) / <alpha-value>)',
          heading: 'rgb(var(--ssp-text-heading) / <alpha-value>)',
          muted:   'rgb(var(--ssp-text-muted) / <alpha-value>)',
          dim:     'rgb(var(--ssp-text-dim) / <alpha-value>)',
        },
        // ── keep accent tokens used across the whole app ──
        accent: {
          blue:    '#6366F1',
          cyan:    '#06B6D4',
          emerald: '#10B981',
          amber:   '#F59E0B',
          rose:    '#F43F5E',
          purple:  '#8B5CF6',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
