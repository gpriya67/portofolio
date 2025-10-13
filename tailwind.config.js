/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        clash: ["'Clash Display'", "sans-serif"],
      },
      colors:{
        /*   primary: "var(--color-primary, #999999)", */
        primary:'#999999',
        /* secondary:'#eb9c4c',
         'present-green': '#00FF00',  */

         secondary:'var(--color-secondary,#eb9c4c)'
      },
 keyframes: {
       
        blink: {
          '0%, 100%': { opacity: '1' }, 
          '50%': { opacity: '0.1' }, 
        }
      },
      animation: {
       
        blink: 'blink 1.5s ease-in-out infinite', 
      },
      
    },
  },
  plugins: [],
}
