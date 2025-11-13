/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // --- Custom Fonts ---
      fontFamily: {
        'body': ['Montserrat', 'sans-serif'],
        'heading': ['Cormorant Garamond', 'serif'],
        'subheading': ['Cormorant Garamond', 'sans-serif'],
        'button': ['Montserrat', 'sans-serif'],
      },

      // --- Custom Box Shadows ---
      boxShadow: {
        'custom-shadow': '0 4px 4px rgba(0, 0, 0, 0.25)', // existing strong shadow
        'prestige-nav': '0 1px 12px 0 rgba(0,0,0,0.05)',   // subtle nav shadow
      },

      // --- Custom Max Width ---
      maxWidth: {
        '8xl': '90rem',
        '9xl': '100rem',
        '10xl': '110rem',
      },

      // --- Custom Colors ---
      colors: {
        totalgrey: '#f4f4f4',
        PrestigeGrey: '#FBFBFB',
        PrestigeDarkGrey: '#2F2F2F',
        PrestigeBrown: '#856D47',
        PrestigeGold: '#bea050',              // <-- Prestige gold accent!
        PrimaryNambiar: '#3A5C34',
        NambiarLightGreen: '#D9E3D8',
        PrestigeLightBrown: '#F1E4C9',

        Brigadeyellow: '#F5BA2D',

        sumadhuraBrown1: '#1B1811',
        sumadhuraBrown2: '#4A3113',
        sumadhuraBrown3: '#E3D8BC',
        sumadhurayellowtext: '#CFAC5F',
        sumadhurawhitetext: '#C7C5C3',
        sumadhurayellowtext3: '#D09B29',
      },

      // --- Custom Opacities ---
      opacity: {
        '10': '0.10',
        '22': '0.22',
        '78': '0.78',
        '90': '0.90',
      },

      // --- Custom Animations ---
      animation: {
        bounceY: 'bounceY 1.5s infinite',
      },

      // --- Custom Keyframes ---
      keyframes: {
        bounceY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
