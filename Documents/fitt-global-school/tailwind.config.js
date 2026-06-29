/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette
        // Backgrounds: cream (#FBE2DB), bgsoft (#F5FAFD), white
        // Text/brand:  ink (#31355D), primary (#56509F), white
        primary: { DEFAULT: '#56509F', dark: '#31355D', soft: '#ECEBF6' },
        accent: { DEFAULT: '#56509F', soft: '#FBE2DB' },
        ink: '#31355D',
        body: '#4c5072',
        muted: '#8b8fa8',
        line: '#e7e4f1',
        cream: '#FBE2DB',
        bgsoft: '#F5FAFD',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: { container: '1180px' },
      boxShadow: {
        soft: '0 6px 20px rgba(49, 53, 93, 0.06)',
        card: '0 22px 50px rgba(49, 53, 93, 0.10)',
        cardlg: '0 40px 80px rgba(49, 53, 93, 0.16)',
      },
      keyframes: {
        'marquee-up': { '0%': { transform: 'translateY(0)' }, '100%': { transform: 'translateY(-50%)' } },
        floaty: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        morph: {
          '0%, 100%': { borderRadius: '46% 54% 60% 40% / 52% 44% 56% 48%' },
          '50%': { borderRadius: '60% 40% 42% 58% / 44% 60% 40% 56%' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        'marquee-up': 'marquee-up 28s linear infinite',
        floaty: 'floaty 4s ease-in-out infinite',
        morph: 'morph 9s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
      },
    },
  },
  plugins: [],
};
