import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': 'var(--color-bg-base)',
        'bg-surface-1': 'var(--color-bg-surface-1)',
        'bg-surface-2': 'var(--color-bg-surface-2)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-muted': 'var(--color-text-muted)',
        'accent-teal': 'var(--color-accent-teal)',
        'accent-blue': 'var(--color-accent-blue)',
        'border-subtle': 'var(--color-border-subtle)',
      }
    }
  },
  plugins: [],
};

export default config;