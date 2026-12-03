/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        raised: 'rgb(var(--color-raised) / <alpha-value>)',
        brand: 'rgb(var(--color-brand) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        copy: 'rgb(var(--color-copy) / <alpha-value>)',
        subtle: 'rgb(var(--color-subtle) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        sky: 'rgb(var(--color-sky) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['51px', { lineHeight: '1.05', fontWeight: '700' }],
        h2: ['43px', { lineHeight: '1.1', fontWeight: '700' }],
        body: ['27px', { lineHeight: '1.4', fontWeight: '500' }],
        base: ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        sm: ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        xs: ['12px', { lineHeight: '1.4', fontWeight: '300' }],
        caption: ['11px', { lineHeight: '1.4', fontWeight: '300' }],
        label: ['10px', { lineHeight: '1.4', fontWeight: '400' }],
      },
      borderRadius: {
        DEFAULT: '21px',
        sm: '21px',
        md: '21px',
        lg: '21px',
        xl: '21px',
        '2xl': '21px',
        '3xl': '21px',
        full: '21px',
      },
      spacing: {
        header: '43px',
      },
      height: {
        header: '43px',
      },
      maxWidth: {
        site: '1440px',
      },
    },
  },
  plugins: [],
};
