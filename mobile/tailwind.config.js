/** @type {import('tailwindcss').Config} */
// Colors: Flowstep "Quiet Violet" theme, dark mode, converted from oklch to hex.
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#04050f',
        foreground: '#edeef7',
        card: '#0a0b1c',
        primary: { DEFAULT: '#9c93ff', foreground: '#060611' },
        secondary: { DEFAULT: '#1a1b2b', foreground: '#e9eaf5' },
        muted: { DEFAULT: '#161724', foreground: '#adb0c1' },
        accent: { DEFAULT: '#1d1f37', foreground: '#e9eaf5' },
        destructive: '#e55551',
        border: 'rgba(255,255,255,0.12)',
        input: 'rgba(255,255,255,0.16)',
        success: '#5bbd74',
        warning: '#e9ab2b',
        sidebar: '#080816',
      },
      borderRadius: { sm: '6px', md: '9px', lg: '12px', xl: '18px', '2xl': '24px' },
    },
  },
  plugins: [],
};
