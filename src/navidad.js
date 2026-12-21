// Navidad en la web de Elena: una franja arriba que lleva a la Botica de Navidad
// y un polvo dorado que cae despacio (el de la Botica). Solo del 1 de diciembre al
// 6 de enero; pasado Reyes no se pinta nada y este archivo se puede borrar.
// Quien cierra la franja no la vuelve a ver. Con «reducir movimiento», sin polvo.

const hoy = new Date()
const enFechas = (hoy.getMonth() === 11) || (hoy.getMonth() === 0 && hoy.getDate() <= 6)
const CLAVE = 'ef-navidad-franja-cerrada'

if (enFechas && typeof document !== 'undefined') {
  const css = `
.ef-nav-franja{position:relative;z-index:51;background:#2A0B14;color:#F6EAE6;
  font:500 13px/1.4 'Montserrat',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;
  letter-spacing:.02em;text-align:center;padding:10px 46px;
  background-image:radial-gradient(circle at 12% 50%,rgba(212,175,106,.16),transparent 40%),radial-gradient(circle at 88% 50%,rgba(212,175,106,.16),transparent 40%)}
.ef-nav-franja a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center}
.ef-nav-franja a:hover .ef-nav-cta,.ef-nav-franja a:focus-visible .ef-nav-cta{border-bottom-color:#D4AF6A}
.ef-nav-franja svg{flex:none}
.ef-nav-cta{color:#E8CC8E;font-weight:600;border-bottom:1px solid transparent;transition:border-color .2s}
.ef-nav-cerrar{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:32px;height:32px;
  border:0;background:transparent;color:#F6EAE6;opacity:.7;font-size:20px;line-height:1;cursor:pointer;border-radius:50%}
.ef-nav-cerrar:hover,.ef-nav-cerrar:focus-visible{opacity:1;background:rgba(255,255,255,.08)}
.ef-nav-polvo{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}
@media (max-width:560px){.ef-nav-franja{font-size:12px;padding:9px 40px}}
@media print{.ef-nav-franja,.ef-nav-polvo{display:none}}`
  const estilo = document.createElement('style')
  estilo.textContent = css
  document.head.appendChild(estilo)

  // Una ramita con dos bayas, en dorado: lo navideño sin salirse de su marca.
  const ramita = `<svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d="M2 13c5-1 9-4 12-9" stroke="#D4AF6A" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M6 11.5c-1.6-2.4-1-4.6.8-5.6.6 2.2.3 4-.8 5.6zM10.4 8.6c-.6-2.8.6-4.6 2.6-5-.1 2.3-1 3.9-2.6 5zM7.6 12c2.6.8 4.6-.2 5.3-2.1-2.2-.3-4 .4-5.3 2.1z" fill="#D4AF6A" opacity=".85"/><circle cx="16.4" cy="3.6" r="1.9" fill="#C0392B"/><circle cx="19" cy="6" r="1.6" fill="#A52A3A"/></svg>`

  const ponFranja = () => {
    let cerrada = false
    try { cerrada = localStorage.getItem(CLAVE) === '1' } catch { /* sin almacenamiento */ }
    if (cerrada || document.querySelector('.ef-nav-franja')) return
    const franja = document.createElement('div')
    franja.className = 'ef-nav-franja'
    franja.setAttribute('role', 'region')
    franja.setAttribute('aria-label', 'Feliz Navidad')
    franja.innerHTML = `<a href="/botica/?utm_source=web&utm_medium=franja&utm_campaign=botica-navidad">${ramita}<span>Feliz Navidad.</span> <span class="ef-nav-cta">Abre la Botica de Navidad →</span></a><button class="ef-nav-cerrar" type="button" aria-label="Cerrar">×</button>`
    franja.querySelector('button').addEventListener('click', () => {
      franja.remove()
      try { localStorage.setItem(CLAVE, '1') } catch { /* sin almacenamiento */ }
    })
    document.body.prepend(franja)
  }

  const ponPolvo = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const lienzo = document.createElement('canvas')
    lienzo.className = 'ef-nav-polvo'
    lienzo.setAttribute('aria-hidden', 'true')
    document.body.appendChild(lienzo)
    const ctx = lienzo.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let ancho = 0, alto = 0
    const motas = []
    const nueva = (arriba) => ({
      x: Math.random() * ancho,
      y: arriba ? -10 - Math.random() * 40 : Math.random() * alto,
      r: 0.8 + Math.random() * 1.8,
      v: 0.18 + Math.random() * 0.38,
      fase: Math.random() * Math.PI * 2,
      vaiven: 0.25 + Math.random() * 0.5,
      a: 0.22 + Math.random() * 0.38,
      estrella: Math.random() < 0.16,
    })
    const mide = () => {
      ancho = window.innerWidth; alto = window.innerHeight
      lienzo.width = ancho * dpr; lienzo.height = alto * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cuantas = ancho < 600 ? 22 : ancho < 1100 ? 34 : 46
      while (motas.length < cuantas) motas.push(nueva(false))
      motas.length = cuantas
    }
    mide()
    addEventListener('resize', mide)

    const pinta = (m) => {
      ctx.globalAlpha = m.a
      if (m.estrella) {
        // Destello de cuatro puntas, como el polvo de la Botica.
        const s = m.r * 2.6
        ctx.beginPath()
        ctx.moveTo(m.x, m.y - s); ctx.quadraticCurveTo(m.x, m.y, m.x + s, m.y)
        ctx.quadraticCurveTo(m.x, m.y, m.x, m.y + s); ctx.quadraticCurveTo(m.x, m.y, m.x - s, m.y)
        ctx.quadraticCurveTo(m.x, m.y, m.x, m.y - s)
        ctx.fill()
      } else {
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill()
      }
    }
    // Nunca encima del vídeo ni del calendario para reservar: esos huecos se recortan.
    const SIN_POLVO = 'video, iframe, .ef-video'
    let huecos = [], ultimaBusqueda = -1
    let t = 0, id = 0
    const paso = () => {
      t += 0.012
      ctx.clearRect(0, 0, ancho, alto)
      if (t - ultimaBusqueda > 0.6) {
        // Solo el más exterior: dos recortes encajados se anularían entre sí (evenodd).
        const todos = [...document.querySelectorAll(SIN_POLVO)]
        huecos = todos.filter(el => !todos.some(o => o !== el && o.contains(el)))
        ultimaBusqueda = t
      }
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, 0, ancho, alto)
      for (const el of huecos) {
        const r = el.getBoundingClientRect()
        if (r.bottom > 0 && r.top < alto && r.width && r.height) ctx.rect(r.left - 4, r.top - 4, r.width + 8, r.height + 8)
      }
      ctx.clip('evenodd')
      ctx.fillStyle = '#C9A15A'
      for (let i = 0; i < motas.length; i++) {
        const m = motas[i]
        m.y += m.v
        m.x += Math.sin(t + m.fase) * m.vaiven * 0.35
        if (m.y > alto + 10) motas[i] = nueva(true)
        pinta(m)
      }
      ctx.restore()
      ctx.globalAlpha = 1
      id = requestAnimationFrame(paso)
    }
    id = requestAnimationFrame(paso)
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(id)
      if (!document.hidden) id = requestAnimationFrame(paso)
    })
  }

  const empieza = () => { ponFranja(); ponPolvo() }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', empieza)
  else empieza()
}
