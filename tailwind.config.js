/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        /* Brand neutrals */
        ink:    '#16161a',
        slate:  '#242629',
        mist:   '#f8f7f4',
        cloud:  '#efefef',
        fog:    '#94a1b2',
        /* Lost — warm red / crimson */
        lost: {
          50:  '#fff5f5',
          100: '#ffe3e3',
          200: '#ffc9c9',
          300: '#ffa8a8',
          400: '#ff6b6b',
          500: '#fa4040',
          600: '#e42020',
          700: '#c01a1a',
          800: '#9c1818',
          900: '#7d1a1a',
          glow: 'rgba(250,64,64,0.22)',
        },
        /* Found — teal-green */
        found: {
          50:  '#edfcf5',
          100: '#d3f9e8',
          200: '#aaf0d2',
          300: '#73e4b8',
          400: '#39cf97',
          500: '#18b47d',
          600: '#0d9266',
          700: '#0b7453',
          800: '#0c5c42',
          900: '#0b4c38',
          glow: 'rgba(24,180,125,0.22)',
        },
      },
      boxShadow: {
        'card':       '0 2px 12px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.07)',
        'lost-glow':  '0 8px 32px rgba(250,64,64,0.18)',
        'found-glow': '0 8px 32px rgba(24,180,125,0.18)',
        'modal':      '0 24px 80px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.1)',
        'btn':        '0 2px 8px rgba(0,0,0,0.12)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '3xl':   '1.5rem',
        '4xl':   '2rem',
      },
      animation: {
        'fade-up':      'fadeUp 0.55s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':      'fadeIn 0.35s ease both',
        'scale-in':     'scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
        'float':        'float 7s ease-in-out infinite',
        'float-alt':    'float 9s ease-in-out infinite 2s',
        'slide-up':     'slideUp 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'modal-in':     'modalIn 0.4s cubic-bezier(0.34,1.2,0.64,1) both',
        'backdrop-in':  'backdropIn 0.3s ease both',
        'pulse-dot':    'pulseDot 1.8s ease-in-out infinite',
        'shimmer':      'shimmer 1.8s linear infinite',
        'bounce-soft':  'bounceSoft 0.5s cubic-bezier(0.34,1.56,0.64,1)',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity:'0', transform:'translateY(20px)' },
          '100%': { opacity:'1', transform:'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity:'0' },
          '100%': { opacity:'1' },
        },
        scaleIn: {
          '0%':   { opacity:'0', transform:'scale(0.92)' },
          '100%': { opacity:'1', transform:'scale(1)' },
        },
        float: {
          '0%,100%': { transform:'translateY(0px)' },
          '50%':     { transform:'translateY(-14px)' },
        },
        slideUp: {
          '0%':   { opacity:'0', transform:'translateY(12px)' },
          '100%': { opacity:'1', transform:'translateY(0)' },
        },
        modalIn: {
          '0%':   { opacity:'0', transform:'scale(0.88) translateY(24px)' },
          '100%': { opacity:'1', transform:'scale(1) translateY(0)' },
        },
        backdropIn: {
          '0%':   { opacity:'0' },
          '100%': { opacity:'1' },
        },
        pulseDot: {
          '0%,100%': { transform:'scale(1)', opacity:'1' },
          '50%':     { transform:'scale(1.5)', opacity:'0.6' },
        },
        shimmer: {
          '0%':   { backgroundPosition:'-200% 0' },
          '100%': { backgroundPosition:'200% 0' },
        },
        bounceSoft: {
          '0%':   { transform:'scale(1)' },
          '40%':  { transform:'scale(0.95)' },
          '70%':  { transform:'scale(1.04)' },
          '100%': { transform:'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
