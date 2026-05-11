//tailwind.config.js

import PrimeUI from 'tailwindcss-primeui'

export default {
  // other settings
  theme: {
    extend: {
      options: {
        cssLayer: {
          name: 'primevue', //any name you want. will be referenced on app.css
          order: 'tailwind-base, primeui, tailwind-utilities'
        }
      },
      borderRadius: {
        DEFAULT: 'var(--p-content-border-radius)',
      },
    },
  },
  darkMode: ['class', '.my-app-dark'],
  plugins: [forms, PrimeUI],
  //other settings
}