import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { AUTODIAGNOSTICOS } from './src/elena/autodiagnosticos.js'

// /metodocentro1 … /metodocentro12: un autodiagnóstico por cada PDF de Elena. Es
// la misma página que /metodocentro/; aquí solo se copia con el título y la
// vista previa (WhatsApp, Instagram) de cada uno. En local, la misma página.
function metodocentros() {
  const RUTA = /^\/metodocentro\d+\/?(?=$|[?#])/
  const enLocal = (server) => {
    server.middlewares.use((req, _res, next) => {
      if (RUTA.test(req.url)) req.url = req.url.replace(RUTA, '/metodocentro/')
      next()
    })
  }
  let salida
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'metodocentros',
    configResolved(c) { salida = resolve(c.root, c.build.outDir) },
    configureServer: enLocal,
    closeBundle() {
      const base = readFileSync(resolve(salida, 'metodocentro/index.html'), 'utf8')
      const cambia = (html, re, valor) => {
        if (!re.test(html)) throw new Error(`metodocentros: no encuentro ${re} en metodocentro/index.html`)
        return html.replace(re, (_, a, b) => `${a}${esc(valor)}${b}`)
      }
      for (const a of AUTODIAGNOSTICOS) {
        let html = base
        html = cambia(html, /(<title>)[^<]*(<\/title>)/, `${a.titulo} · Elena Fontecha`)
        html = cambia(html, /(<meta name="description" content=")[^"]*(")/, a.sub)
        html = cambia(html, /(<meta property="og:title" content=")[^"]*(")/, a.titulo)
        html = cambia(html, /(<meta property="og:description" content=")[^"]*(")/, a.sub)
        html = cambia(html, /(<meta property="og:url" content="[^"]*\/metodocentro)(\/")/, String(a.n))
        mkdirSync(resolve(salida, `metodocentro${a.n}`), { recursive: true })
        writeFileSync(resolve(salida, `metodocentro${a.n}/index.html`), html)
      }
    },
  }
}

// /botica/ es HTML estático (public/): no pasa por Vite. Si hay píxel, se le
// mete el mismo código de src/medicion.js al final, con el ID ya puesto.
function boticaMedicion(pixel) {
  let salida
  return {
    name: 'botica-medicion',
    configResolved(c) { salida = resolve(c.root, c.build.outDir) },
    closeBundle() {
      if (!pixel) return
      const ruta = resolve(salida, 'botica/index.html')
      const html = readFileSync(ruta, 'utf8')
      if (!html.includes('</body>')) throw new Error('botica-medicion: no encuentro </body> en botica/index.html')
      const codigo = readFileSync(resolve(__dirname, 'src/medicion.js'), 'utf8').replace(/^export /gm, '')
      const script = `<script>\n${codigo}\niniciaMedicion(${JSON.stringify(pixel)})\n</script>\n</body>`
      writeFileSync(ruta, html.replace('</body>', () => script))
    },
  }
}

// Las páginas de la web: la web larga, que explica el método (/), el embudo
// corto con la VSL y el autodiagnóstico (/metodocentro/), la landing de la
// formación gratis (/formacion-gratis/) y las tres legales (/legales/…), que son
// HTML sin JavaScript. /login no es una página: vercel.json lo manda a la pantalla
// de entrar de la formación (formacion.elenafontecha.app/login).
export default defineConfig(({ mode }) => ({
  plugins: [react(), metodocentros(), boticaMedicion(loadEnv(mode, process.cwd(), 'VITE_').VITE_META_PIXEL_ID || '')],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        metodocentro: resolve(__dirname, 'metodocentro/index.html'),
        formacion: resolve(__dirname, 'formacion-gratis/index.html'),
        privacidad: resolve(__dirname, 'legales/politica-privacidad/index.html'),
        avisoLegal: resolve(__dirname, 'legales/aviso-legal/index.html'),
        cookies: resolve(__dirname, 'legales/politica-cookies/index.html'),
      },
    },
  },
}))
