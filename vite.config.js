import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /<repo-name>/, so every asset
  // URL must be prefixed with that path. Without this, the deployed
  // site loads a blank page because it looks for assets at the domain
  // root instead of /bento-tea/.
  base: '/bento-tea/',
})