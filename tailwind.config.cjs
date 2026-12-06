/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#ECE8E1',
        'paper-2': '#E4DFD6',
        ink: '#1C1B19',
        'ink-2': '#5C5850',
        line: '#C9C2B6',
        signal: '#FF4D1A',
        bone: '#EEEBE4',
        char: '#131313',
        smoke: '#8A867E',
        cobalt: '#2B3CFF',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
        arch: ['Archivo', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        plex: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest: '-.055em' },
    },
  },
  plugins: [],
};
