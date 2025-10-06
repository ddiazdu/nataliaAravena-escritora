/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#845EC2",   // morado principal
        dark: "#4B4453",      // gris oscuro
        light: "#B0A8B9",     // lavanda suave
        accent1: "#C34A36",   // rojo pasión
        accent2: "#FF8066"    // coral
      },
      fontFamily: {
        display: ["OptimusPrinceps", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      }
    }
    ,
  },
  plugins: [],
}
