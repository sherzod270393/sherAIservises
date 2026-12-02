import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F0F7FF',
        surface: '#FFFFFF',
        'surface-blue': '#E6F2FF',
        ink: {
          DEFAULT: '#0A1628',
          secondary: '#334E68',
          muted: '#486581',
        },
        line: '#CCE2F8',
        accent: {
          DEFAULT: '#0284C7',
          hover: '#0369A1',
          bright: '#38BDF8',
          soft: '#E0F2FE',
        },
      },
      fontFamily: {
        sans: ['Manrope Variable', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'Cascadia Code', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        sky: '0 10px 30px -10px rgba(2, 132, 199, 0.16)',
        'sky-lg': '0 20px 45px -15px rgba(2, 132, 199, 0.24)',
      },
    },
  },
  plugins: [],
};

export default config;
