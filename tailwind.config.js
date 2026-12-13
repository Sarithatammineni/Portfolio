/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette: deep black, charcoal, dark grey, white, grey text, signature red.
        void: '#080808',
        ink: '#141414',
        panel: '#202020',
        line: '#2b2b2b',
        accent: { DEFAULT: '#FF3B30', soft: '#FF8A80' },
        muted: '#A1A1A1',
        // Neutral grey ramp, so text steps stay on-palette.
        slate: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D6D6D6',
          400: '#A1A1A1',
          500: '#8C8C8C',
          600: '#707070',
          700: '#565656',
          800: '#3A3A3A',
          900: '#262626',
          950: '#141414',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"Space Grotesk"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: { content: '1200px' },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -22px, 0) scale(1.05)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)', opacity: '0.55' },
          '50%': { transform: 'translate3d(28px, -18px, 0) scale(1.12)', opacity: '0.85' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(255,59,48,0.45)' },
          '70%': { boxShadow: '0 0 0 12px rgba(255,59,48,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255,59,48,0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shine: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        'sweep': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 11s ease-in-out infinite',
        aurora: 'aurora 16s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
        marquee: 'marquee 32s linear infinite',
        shine: 'shine 9s linear infinite',
        sweep: 'sweep 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
