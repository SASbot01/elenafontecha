import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Las páginas de la web: la web larga, que explica el método (/), el embudo
// corto con la VSL y el autodiagnóstico (/metodocentro/), la landing de la
// formación gratis (/formacion-gratis/), el acceso a la plataforma (/login/) y las tres legales (/legales/…), que son
// HTML sin JavaScript.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        metodocentro: resolve(__dirname, 'metodocentro/index.html'),
        formacion: resolve(__dirname, 'formacion-gratis/index.html'),
        login: resolve(__dirname, 'login/index.html'),
        privacidad: resolve(__dirname, 'legales/politica-privacidad/index.html'),
        avisoLegal: resolve(__dirname, 'legales/aviso-legal/index.html'),
        cookies: resolve(__dirname, 'legales/politica-cookies/index.html'),
      },
    },
  },
})
