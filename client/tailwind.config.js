/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        secondary: '#3B82F6'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.15)'
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(1000px 500px at top right, rgba(59,130,246,0.15), transparent)',
        'hero-gradient': 'linear-gradient(135deg, rgba(30,64,175,0.08) 0%, rgba(59,130,246,0.08) 100%)'
      }
    },
  },
  plugins: []
} 