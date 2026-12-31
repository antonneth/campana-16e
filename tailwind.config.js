/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tactical: {
          bg: '#0F1115',
          panel: '#181B22',
          elevated: '#1F232D',
          input: '#12151B',
          border: '#262A34',
          borderHover: '#363C4A',
          ivory: '#E6E8EC',
          body: '#C9CED8',
          muted: '#9CA3AF',
          gold: '#E6E8EC',
          goldDim: '#9CA3AF',
          crimson: '#EF4444',
          amber: '#F59E0B',
          emerald: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Montserrat', 'system-ui', '-apple-system', 'sans-serif']
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.72' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'emerald-flash': {
          '0%': { opacity: '0' },
          '22%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'xp-pop': {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.96)' },
          '18%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '82%': { opacity: '1', transform: 'translateY(-3px) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-12px) scale(0.98)' },
        }
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slide-up 0.22s ease-out forwards',
        'emerald-flash': 'emerald-flash 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'xp-pop': 'xp-pop 2.2s ease-out forwards',
      }
    },
  },
  plugins: [],
};
