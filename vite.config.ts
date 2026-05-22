import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repositoryName = 'copilot-pro-docentes'

export default defineConfig({
  base: `/${repositoryName}/`,
  plugins: [react()],
})
