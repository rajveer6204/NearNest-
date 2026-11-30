/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nearnest: {
          primary: '#2E7D32', // GreenPrimary from Android
          'primary-hover': '#256629',
          'primary-container': '#A5D6A7',
          'on-primary-container': '#002204',
          secondary: '#4CAF50', // GreenSecondary
          'secondary-container': '#C8E6C9',
          tertiary: '#1B5E20', // GreenTertiary
          'tertiary-container': '#81C784',
          bg: '#F6FBF6', // NearNestBackgroundLight
          surface: '#FFFFFF',
          text: '#1A1C1A',
          muted: '#5F6368',
          border: '#E0E7E0',
          accent: '#FFB300'
        }
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(46, 125, 50, 0.08), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        hover: '0 10px 25px -5px rgba(46, 125, 50, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out',
        slideIn: 'slideIn 0.25s ease-out',
        slideUp: 'slideUp 0.25s ease-out',
        scaleUp: 'scaleUp 0.25s ease-out',
      }
    },
  },
  plugins: [],
}
