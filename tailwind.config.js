/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        g: {
          50:'#f2f7ee', 100:'#e0ecd4', 200:'#c1d9a9', 300:'#99bf78',
          400:'#72a34a', 500:'#557d34', 600:'#436228', 700:'#344d1f',
          800:'#263a17', 900:'#192710', 950:'#0d1509',
        },
        cream: '#f8f5ee',
        parchment: '#f0ead8',
        bark: '#2c2416',
      },
      fontFamily: {
        sans: ['Inter','system-ui','sans-serif'],
      },
    },
  },
  plugins: [],
}
