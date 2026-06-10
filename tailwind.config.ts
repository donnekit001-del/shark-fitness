import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        shark: {
          black: '#050608',
          graphite: '#11151c',
          steel: '#8b99a8',
          ice: '#e9f4ff',
          cyan: '#29d3ff',
          gold: '#e8b85a'
        }
      },
      boxShadow: {
        glow: '0 0 40px rgba(41, 211, 255, 0.18)'
      }
    }
  },
  plugins: [],
}
export default config
