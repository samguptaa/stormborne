import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem', lg: '2.5rem' },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px'
      }
    },
    extend: {
      colors: {
        bone: '#FAF7F2',
        cream: '#F2EDE5',
        ink: '#0B0D10',
        obsidian: '#0E1116',
        mist: '#6B6F76',
        haze: '#A8ACB3',
        storm: '#5B5BFF',
        'storm-deep': '#3A38C7',
        bolt: '#E8FF52',
        ember: '#FF7849'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-serif', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        15: '0.15',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85'
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 9vw, 9.5rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.75rem, 6.5vw, 6.5rem)', { lineHeight: '0.96', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(2rem, 4.5vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'eyebrow': ['0.75rem', { lineHeight: '1', letterSpacing: '0.18em' }]
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-reverse': 'marquee-reverse 42s linear infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        'pulse-bolt': 'pulse-bolt 1.6s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.2,0.6,0.2,1) both'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        'pulse-bolt': {
          '0%,100%': { opacity: '1', filter: 'drop-shadow(0 0 0px rgba(232,255,82,0))' },
          '50%': { opacity: '0.85', filter: 'drop-shadow(0 0 14px rgba(232,255,82,0.55))' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
