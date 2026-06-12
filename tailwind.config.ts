import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'st-bg':   '#F0EBE0',
        'st-bg2':  '#E8E2D6',
        'st-ink':  '#100E0C',
        'st-ink2': '#3D3930',
        'st-muted':'#8A867C',
        'st-red':  '#D62318',
        'st-red2': '#E84320',
        'st-card': '#FFFFFF',
        'st-dark': '#0A0806',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        body:    ['Satoshi', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'hero':    ['clamp(5rem,12vw,16rem)',  { lineHeight: '0.86', letterSpacing: '0.01em' }],
        'section': ['clamp(3rem,6.5vw,7rem)',  { lineHeight: '0.88', letterSpacing: '0.01em' }],
      },
      keyframes: {
        marquee:      { to: { transform: 'translateX(-50%)' } },
        blink:        { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        sweep:        { '0%': { top: '-4%' }, '100%': { top: '106%' } },
        'scan-sweep': { '0%': { top: '0%' },  '100%': { top: '100%' } },
        'pulse-dot':  {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(214,35,24,0.5)' },
          '70%':     { boxShadow: '0 0 0 8px rgba(214,35,24,0)' },
        },
        'modal-in': {
          from: { opacity: '0', transform: 'scale(0.96) translateY(16px)' },
          to:   { opacity: '1', transform: 'none' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(48px)' },
          to:   { opacity: '1', transform: 'none' },
        },
        'success-in': {
          from: { opacity: '0', transform: 'scale(0.94)' },
          to:   { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        marquee:      'marquee 32s linear infinite',
        blink:        'blink 1s step-end infinite',
        sweep:        'sweep 2.8s ease-in-out infinite',
        'scan-sweep': 'scan-sweep 1.8s linear infinite',
        'pulse-dot':  'pulse-dot 2.5s ease-out infinite',
        'modal-in':   'modal-in 0.38s cubic-bezier(.16,1,.3,1) both',
        'slide-up':   'slide-up 0.7s cubic-bezier(.16,1,.3,1) both',
        'success-in': 'success-in 0.5s cubic-bezier(.16,1,.3,1) both',
      },
    },
  },
  plugins: [],
}

export default config
