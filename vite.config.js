import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'happy-dom' // Happy DOM es un entorno de prueba ligero que simula un navegador real
  }
})
