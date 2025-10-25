// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // <-- MAKE SURE THIS MATCHES YOUR FOLDER STRUCTURE
    "./public/index.html",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}