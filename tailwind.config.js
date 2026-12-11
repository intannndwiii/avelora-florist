/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        avelora: {
          cream: '#F8FBFF',
          surface: '#EBF3FF',
          sage: '#1E3A8A',
          sageLight: '#2563EB',
          sageDark: '#0F172A',
          rose: '#FF4D67',
          beige: '#DBEAFE',
          charcoal: '#0F172A',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
      }
    },
  },
  plugins: [],
}