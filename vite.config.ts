import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path precisa bater com o nome do repositório no GitHub Pages:
// https://<usuario>.github.io/magic-cup/
// https://vite.dev/config/
export default defineConfig({
  base: '/magic-cup/',
  plugins: [react()],
})
