import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages — change this if your repo name is different
  base: '/website-jobsnskills/',
})
