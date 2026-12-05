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
        // K2PaperK2Spray ink theme — 'sky' is remapped so every existing sky-* class picks up the new brand color
        sky: {
          50: '#eef0fb',
          100: '#dde1f6',
          200: '#bcc3ec',
          300: '#8e98da',
          400: '#5c68c2',
          500: '#2f3a9e',
          600: '#262f86',
          700: '#1f266d',
          800: '#181d55',
          900: '#10143a',
        },
        cyan: {
          50: '#f0fdf4',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        primary: {
          DEFAULT: '#2f3a9e',
          dark: '#1f266d',
          light: '#5c68c2',
        },
        accent: {
          DEFAULT: '#22c55e',
          dark: '#15803d',
          light: '#4ade80',
        },
        paper: '#f7f5ef',
        ink: '#10143a',
        dark: {
          DEFAULT: '#f3f4f6', // Gray-100
          lighter: '#f9fafb', // Gray-50
          darker: '#e5e7eb',  // Gray-200
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(47,58,158,0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(47,58,158,0.7), 0 0 50px rgba(47,58,158,0.3)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
