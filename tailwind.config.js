/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', '"Cinzel"', 'Georgia', 'serif'],
        masthead: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Newsreader"', '"Lora"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          void: 'var(--bg-void)',
          surface: 'var(--bg-paper)',
          elevated: 'var(--bg-paper-elevated)',
          aged: 'var(--bg-paper-aged)',
        },
        ink: {
          primary: 'var(--ink-primary)',
          secondary: 'var(--ink-secondary)',
          muted: 'var(--ink-muted)',
        },
        press: {
          accent: 'var(--accent-primary)',
          secondary: 'var(--accent-secondary)',
          stamp: 'var(--accent-stamp)',
        },
      },
    },
  },
  plugins: [],
}
