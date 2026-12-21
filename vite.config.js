import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  // Vercel serves the app at the domain root. GitHub Pages uses the
  // dedicated build:github-pages script with its repository sub-path.
  base: '/',
})