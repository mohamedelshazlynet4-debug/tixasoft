/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Original Social-Tech Color Palette
        cyber: {
          blue: '#38bdf8',      // Sky blue - for actions
          pink: '#f472b6',      // Warm pink - social & friendly
          purple: '#a78bfa',    // Soft purple - creativity
          green: '#34d399',     // Mint green - growth
          orange: '#fb923c',    // Warm orange - energy & warmth
        },
        social: {
          warm: '#fb923c',      // Orange - warmth & connection
          friendly: '#38bdf8',  // Blue - trust (for actions)
          vibrant: '#f472b6',   // Pink - social energy
          calm: '#a78bfa',      // Purple - comfort
          fresh: '#34d399',     // Green - positivity
        },
        // Night sky background tones
        night: {
          900: '#000510',
          800: '#010a15',
          700: '#020d1a',
          600: '#041220',
          500: '#051525',
        },
        ocean: {
          deep: '#020617',
          dark: '#0a0e1a',
          mid: '#0f1628',
          light: '#1a2744',
        }
      },
      fontFamily: {
        cairo: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
        tajawal: ['var(--font-tajawal)', 'Tajawal', 'sans-serif'],
        sans: ['var(--font-cairo)', 'Cairo', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-right': 'slideInRight 0.6s ease-out',
        'slide-left': 'slideInLeft 0.6s ease-out',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(244, 114, 182, 0.3), 0 0 40px rgba(251, 146, 60, 0.2)',
            opacity: '1'
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(244, 114, 182, 0.5), 0 0 60px rgba(251, 146, 60, 0.4)',
            opacity: '0.9'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'glow-pink': '0 0 30px rgba(244, 114, 182, 0.4)',
        'glow-orange': '0 0 30px rgba(251, 146, 60, 0.4)',
        'glow-blue': '0 0 30px rgba(56, 189, 248, 0.4)',
      }
    },
  },
  plugins: [],
}
