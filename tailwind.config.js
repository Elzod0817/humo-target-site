/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6B00',
          'orange-hover': '#E55F00',
          'orange-light': '#FF8533',
          'orange-glow': 'rgba(255, 107, 0, 0.25)',
          'orange-subtle': 'rgba(255, 107, 0, 0.1)',
        },
        dark: {
          bg: '#0B0E14',
          card: '#131822',
          surface: '#181F2C',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-active': 'rgba(255, 107, 0, 0.4)',
          muted: '#8E9AA8',
          subtle: '#5A6578'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 25px -5px rgba(255, 107, 0, 0.4)',
        'glow-orange-lg': '0 0 35px -5px rgba(255, 107, 0, 0.5)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
