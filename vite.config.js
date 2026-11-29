import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Ruta del sitio en GitHub Pages: https://alisvaz.github.io/portafolioapp/
  base: '/portafolioapp/',
  plugins: [react()],
})
