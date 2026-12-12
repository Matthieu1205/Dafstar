/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2A66',
          50: '#eef2fb',
          100: '#d4ddf3',
          200: '#a9bbe7',
          300: '#7e99db',
          400: '#5377cf',
          500: '#2c54b8',
          600: '#1c3d8f',
          700: '#0A2A66',
          800: '#081f4c',
          900: '#051433',
        },
        orange: {
          DEFAULT: '#F58220',
          light: '#ff9d47',
          dark: '#d96d12',
        },
        accent: {
          DEFAULT: '#D32F2F',
          dark: '#b71c1c',
        },
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 40px -12px rgba(10, 42, 102, 0.18)',
        'card-hover': '0 24px 60px -18px rgba(10, 42, 102, 0.30)',
        soft: '0 4px 24px -8px rgba(10, 42, 102, 0.12)',
      },
      backgroundImage: {
        'navy-grad': 'linear-gradient(135deg, #0A2A66 0%, #081f4c 60%, #0A2A66 100%)',
        'orange-grad': 'linear-gradient(135deg, #F58220 0%, #d96d12 100%)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translate(0,0)' },
          '100%': { transform: 'scale(1.12) translate(-1.5%, -1.5%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both',
        fadeIn: 'fadeIn 0.8s ease both',
        kenburns: 'kenburns 7s ease-out both',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
