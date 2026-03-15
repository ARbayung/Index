module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // scan all JS/JSX/TS/TSX files in src
  ],
  theme: {
    extend: {
      colors: {
      'primary': '#s',
      'secondary': '#070705',
      'accent': '#cee25a',
      },
      fontFamily: {
        primary: ["Roboto", 'sans-serif'],
        secondary: ["Lora", 'serif'],
      },
    },
  },
  plugins: [],
}