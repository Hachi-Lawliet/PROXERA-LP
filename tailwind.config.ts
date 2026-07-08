import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans JP', ...defaultTheme.fontFamily.sans],
        serif: ['Shippori Mincho', ...defaultTheme.fontFamily.serif],
        display: ['Fraunces', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        navy: 'hsl(var(--navy) / <alpha-value>)',
        paper: 'hsl(var(--paper) / <alpha-value>)',
        gray: 'hsl(var(--gray) / <alpha-value>)',
        'accent-blue': 'hsl(var(--accent-blue) / <alpha-value>)',
        'accent-ember': 'hsl(var(--accent-ember) / <alpha-value>)',
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
