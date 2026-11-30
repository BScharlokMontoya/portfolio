import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { publicName } from './src/identity.ts'

export default defineConfig({
  base: '/portfolio/',
  plugins: [
    react(),
    tailwindcss(),
    { name: 'portfolio-public-name', transformIndexHtml: html => html.replaceAll('%PUBLIC_NAME%', publicName) },
  ],
})
