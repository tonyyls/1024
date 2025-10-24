/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'matrix-green': '#00ff41',
        'matrix-dark-green': '#008f11',
        'matrix-blue': '#00bfff',
        'matrix-orange': '#ff6b35',
        'matrix-black': '#0a0a0a',
        'matrix-gray': '#1a1a1a',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Monaco', 'Courier New', 'monospace'],
      },
      animation: {
        'typing': 'typing 3.5s steps(40, end)',
        'blink-caret': 'blink-caret 0.75s step-end infinite',
        'particle-float': 'particle-float 3s linear infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' }
        },
        'blink-caret': {
          'from, to': { 'border-color': 'transparent' },
          '50%': { 'border-color': '#00ff41' }
        },
        'particle-float': {
          '0%': {
            transform: 'translateY(0) rotate(0deg)',
            opacity: '1'
          },
          '100%': {
            transform: 'translateY(-100px) rotate(360deg)',
            opacity: '0'
          }
        },
        'glow-pulse': {
          '0%': {
            'text-shadow': '0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 30px #00ff41'
          },
          '100%': {
            'text-shadow': '0 0 20px #00ff41, 0 0 30px #00ff41, 0 0 40px #00ff41'
          }
        }
      },
      boxShadow: {
        'matrix': '0 0 10px rgba(0, 255, 65, 0.5)',
        'matrix-lg': '0 0 20px rgba(0, 255, 65, 0.3)',
      }
    },
  },
  plugins: [],
}
