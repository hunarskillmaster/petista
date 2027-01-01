import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#24364B',
          800: '#2E445C',
          700: '#3A526D',
        },
        blue: {
          PRIMARY: '#91BFEA',
        },
        gold: {
          PREMIUM: '#D6B878',
        },
        ice: {
          LIGHT: '#F4F8FC',
        },
        white: '#FFFFFF',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(36, 54, 75, 0.06)',
        card: '0 8px 32px -8px rgba(36, 54, 75, 0.08)',
        float: '0 20px 40px -12px rgba(36, 54, 75, 0.10)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '90': '22.5rem',
      },
      typography: (theme: any) => ({
        DEFAULT: {
          css: {
            color: theme('colors.navy.900'),
            maxWidth: 'none',
          },
        },
      }),
    },
  },
  plugins: [],
}

export default config
