/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // /portfolio design tokens (Amanverse uses its own palette in world.css).
        ink: '#0B0B0A', // page background
        'ink-2': '#131311', // raised surface
        'ink-3': '#1C1B18', // hover surface
        bone: '#EDEBE6', // primary text
        'bone-2': '#B9B6AE', // secondary text
        muted: '#8A877F', // tertiary text / labels
        accent: '#FF5A1F', // signal orange
        paper: '#ECE7DD', // light section background
        'accent-deep': '#B93A08', // accent for text on paper (AA contrast)
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        display: ['Anton', 'Impact', '"Arial Narrow"', 'sans-serif'],
      },
      maxWidth: { content: '90rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.2,.7,.2,1)' },
    },
  },
  plugins: [],
};
