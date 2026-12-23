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
        obsidian: {
          950: '#070709',
          900: '#09090B',
          850: '#101014',
          800: '#16161C',
          700: '#23232C',
        },
        titanium: {
          50: '#F5F3EE',
          100: '#EAE8E3',
          300: '#B8B5AE',
          400: '#8F8C86',
          500: '#6D6A65',
        },
        vermilion: {
          DEFAULT: '#E5383B',
          hover: '#FF4D50',
          deep: '#B91C1C',
          soft: 'rgba(229, 56, 59, 0.14)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      backgroundImage: {
        'stage-radial':
          'radial-gradient(circle at 50% 0%, rgba(229, 56, 59, 0.18), transparent 55%)',
        'stage-grid':
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '64px 64px',
      },
    },
  },
  plugins: [],
};

export default config;
