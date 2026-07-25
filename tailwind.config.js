/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#09090B',
        surface: '#0F0F13',
        primary: {
          DEFAULT: '#7C3AED',
          50: '#F3EBFF',
          400: '#9F67F2',
          500: '#7C3AED',
          600: '#6B21D8',
        },
        secondary: {
          DEFAULT: '#A855F7',
          400: '#C084FC',
        },
        accent: {
          DEFAULT: '#06B6D4',
          400: '#22D3EE',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'aurora-gradient':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.35), transparent), radial-gradient(ellipse 60% 50% at 80% 10%, rgba(6,182,212,0.25), transparent)',
        'mesh-gradient':
          'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(168,85,247,0.1) 40%, rgba(6,182,212,0.12))',
        noise: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 40px rgba(124,58,237,0.35)',
        'glow-cyan': '0 0 40px rgba(6,182,212,0.3)',
        card: '0 8px 32px rgba(0,0,0,0.45)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        blob: 'blob 12s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        gradient: 'gradient 8s ease infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
