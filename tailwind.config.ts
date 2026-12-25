import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)'],
        inter: ['var(--font-inter)'],
        sans: ['var(--font-inter)'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'texture-light': 'url("https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")',
        'texture-dark': 'url("https://images.pexels.com/photos/5848768/pexels-photo-5848768.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")',
        'hero-pattern': 'url("https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")',
      },
      colors: {
        background: '#ffffff',
        foreground: '#000000',
        primary: {
          DEFAULT: '#eac61b', // Marigold Yellow
          sunshine: '#FFD93D', // Sunshine Yellow
          lime: '#A3E635',     // Electric Lime
          light: '#f3d84d',
          dark: '#d1b218',
        },
        secondary: {
          DEFAULT: '#FF5A5F', // Esharo Coral Red
          crimson: '#E74C3C',
          coral: '#FF6B6B',
        },
        tertiary: {
          DEFAULT: '#000000', // Obsidian Black
          charcoal: '#222222',
          peach: '#FFE5D4',   // Soft Peach Apricot
          cream: '#FFF7F0',   // Warm Linen Cream
          ecru: '#F9F6F1',    // Oatmeal Ecru
          sand: '#ECDBBA',    // Khadi Sand
          sage: '#D8D9CF',    // Muted Linen Sage
          weathered: '#D7CCC8',
          offwhite: '#F5F5F5',
          white: '#ffffff',
        },
        accent: {
          DEFAULT: '#4ECDC4', // Neo Mint / Turquoise
          purple: '#8E44AD',
          green: '#27AE60',
          blue: '#4A90E2',
          indigo: '#1565C0',
          ice: '#E3F6FF',
          olive: '#414535',
          earth: '#8D6E63',
        },
        text: '#000000',
        border: '#f5f5f5',
        muted: '#f5f5f5',
        card: '#ffffff',
        button: '#eac61b',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        lg: '1rem',
        md: '0.75rem',
        sm: '0.5rem',
      },
      boxShadow: {
        'premium': '0 4px 12px 0 rgba(0,0,0,0.08)',
        'premium-lg': '0 8px 24px 0 rgba(0,0,0,0.10)',
        'premium-xl': '0 16px 32px 0 rgba(0,0,0,0.12)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;