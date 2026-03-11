/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:          '#000000',
        surface:     'rgba(255,255,255,0.04)',
        card:        'rgba(255,255,255,0.07)',
        'card-hover':'rgba(255,255,255,0.11)',
        border:      'rgba(255,255,255,0.08)',
        'border-hi': 'rgba(255,255,255,0.18)',
        text:        '#e2e8f0',
        muted:       '#6b7280',
        dim:         'rgba(255,255,255,0.12)',
        cyan:        '#06b6d4',
        green:       '#22c55e',
        amber:       '#f59e0b',
        rose:        '#f43f5e',
        violet:      '#8b5cf6',
        blue:        '#3b82f6',
        orange:      '#f97316',
        pink:        '#ec4899',
      },
      fontFamily: {
        sans: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-16px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px) scale(0.97)' },
          to:   { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        glassIn: {
          from: { opacity: '0', transform: 'translateY(12px) scale(0.98)', backdropFilter: 'blur(0px)' },
          to:   { opacity: '1', transform: 'translateY(0) scale(1)',       backdropFilter: 'blur(16px)' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-4px)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.94)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'pulse-soft':   'pulseSoft 2.5s ease-in-out infinite',
        'slide-in':     'slideIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-in-left':'slideInLeft 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-up':     'slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in':      'fadeIn 0.35s ease forwards',
        'blink':        'blink 1s step-end infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
        'glass-in':     'glassIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'float':        'floatY 3s ease-in-out infinite',
        'scale-in':     'scaleIn 0.3s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      boxShadow: {
        // structural
        drawer:         '4px 0 40px rgba(0,0,0,0.7)',

        // glass layers — bg shadow + inset top sheen + inset bottom dark
        glass:          '0 2px 16px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.10), inset 0 -1px 0 rgba(0,0,0,0.20)',
        'glass-hover':  '0 4px 24px rgba(0,0,0,0.5), 0 16px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(0,0,0,0.25)',
        'glass-active': '0 1px 4px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 2px 8px rgba(0,0,0,0.30)',
        'glass-modal':  '0 8px 48px rgba(0,0,0,0.6), 0 32px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)',

        // accent glows
        'glow-cyan':    '0 0 20px rgba(6,182,212,0.30),  0 0 60px rgba(6,182,212,0.10)',
        'glow-violet':  '0 0 20px rgba(139,92,246,0.30), 0 0 60px rgba(139,92,246,0.10)',
        'glow-green':   '0 0 20px rgba(34,197,94,0.30),  0 0 60px rgba(34,197,94,0.10)',
        'glow-rose':    '0 0 20px rgba(244,63,94,0.30),  0 0 60px rgba(244,63,94,0.10)',
        'glow-amber':   '0 0 20px rgba(245,158,11,0.30), 0 0 60px rgba(245,158,11,0.10)',
      },
      backdropBlur: {
        glass:  '16px',
        'glass-sm': '8px',
        'glass-lg': '32px',
        'glass-xl': '48px',
      },
      backdropSaturate: {
        glass: '1.4',
      },
    },
  },
  plugins: [],
}