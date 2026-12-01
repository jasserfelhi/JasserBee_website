import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Le site est 100 % statique : aucun backend, aucune variable secrète.
export default defineConfig({
  plugins: [react()],
  // Pour GitHub Pages sur un sous-dossier, définir VITE_BASE=/nom-du-repo/
  // Pour jasserbeee.tn (Cloudflare Pages ou domaine personnalisé), laisser "/".
  base: process.env.VITE_BASE || '/',
  build: {
    outDir: 'dist',
    target: 'es2019',
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    sourcemap: false,
  },
  server: {
    port: 5173,
    open: true,
  },
})
