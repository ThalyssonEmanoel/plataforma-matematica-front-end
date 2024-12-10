/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/app/(auth)/**/*.{js,ts,jsx,tsx}',
            './src/app/(no-auth)/**/*.{js,ts,jsx,tsx}',
            './src/app/**/*.{js,ts,jsx,tsx}', 
            './src/components/**/*.{js,ts,jsx,tsx}'],
  darkMode: false,
  theme: {
    extend: {
      colors: {
        cinza_c2: "#C2C2C2",
        verde:"#1DDD91",
        verde_escuro: "#00C575",
        preto: "#383838",
      },
    },
  },
  plugins: [],
}

