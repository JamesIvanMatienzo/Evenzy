/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f8f9ff',
          dim: '#ccdbf3',
          bright: '#f8f9ff',
          'container-lowest': '#ffffff',
          'container-low': '#eff4ff',
          container: '#e6eeff',
          'container-high': '#dce9ff',
          'container-highest': '#d5e3fc',
          tint: '#5654a8',
          variant: '#d5e3fc',
        },
        'on-surface': {
          DEFAULT: '#0d1c2e',
          variant: '#474651',
        },
        'inverse-surface': '#233144',
        'inverse-on-surface': '#eaf1ff',
        outline: {
          DEFAULT: '#777682',
          variant: '#c8c5d3',
        },
        primary: {
          DEFAULT: '#1a146b',
          container: '#312e81',
          fixed: '#e2dfff',
          'fixed-dim': '#c3c0ff',
        },
        'on-primary': {
          DEFAULT: '#ffffff',
          container: '#9c9af4',
          fixed: '#100563',
          'fixed-variant': '#3e3c8f',
        },
        'inverse-primary': '#c3c0ff',
        secondary: {
          DEFAULT: '#712ae2',
          container: '#8a4cfc',
          fixed: '#eaddff',
          'fixed-dim': '#d2bbff',
        },
        'on-secondary': {
          DEFAULT: '#ffffff',
          container: '#fffbff',
          fixed: '#25005a',
          'fixed-variant': '#5a00c6',
        },
        tertiary: {
          DEFAULT: '#222426',
          container: '#383a3b',
          fixed: '#e2e2e3',
          'fixed-dim': '#c6c6c7',
        },
        'on-tertiary': {
          DEFAULT: '#ffffff',
          container: '#a3a4a5',
          fixed: '#1a1c1d',
          'fixed-variant': '#454748',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        'on-error': {
          DEFAULT: '#ffffff',
          container: '#93000a',
        },
        background: '#f8f9ff',
        'on-background': '#0d1c2e',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'label-caps': ['12px', { lineHeight: '16px', letterSpacing: '0.05em', fontWeight: '700' }],
        'table-header': ['14px', { lineHeight: '20px', fontWeight: '600' }],
      },
      spacing: {
        'base': '8px',
        'gutter': '24px',
        'margin-mobile': '16px',
        'margin-desktop': '64px',
        'section-gap': '80px',
        'container-max': '1280px',
      },
      maxWidth: {
        'container-max': '1280px',
      },
      borderRadius: {
        sm: '0.125rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        full: '9999px',
      },
      boxShadow: {
        'float': '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
