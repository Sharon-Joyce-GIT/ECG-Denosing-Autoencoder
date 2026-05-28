/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#040b16',
        surface: '#0f172a',
        surfaceHighlight: '#1e293b',
        primary: '#3b82f6',
        primaryHover: '#2563eb',
        success: '#10b981',
        danger: '#ef4444',
        text: '#f8fafc',
        textMuted: '#94a3b8'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'glow': '0 0 20px -5px rgba(59, 130, 246, 0.5)',
      }
    },
  },
  plugins: [],
}
