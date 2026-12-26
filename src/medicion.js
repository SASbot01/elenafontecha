// El píxel de Meta y el aviso de cookies.
//
// Apagado mientras no haya ID: sin VITE_META_PIXEL_ID no se carga nada ni sale
// ningún aviso, y la web queda como estaba. Con ID, se pregunta una vez
// (Aceptar y Rechazar igual de visibles, como pide la AEPD) y el píxel solo se
// carga si se acepta. «Configurar cookies», en el pie, vuelve a preguntar.
//
// Sin imports ni import.meta a propósito: vite.config.js copia este mismo código
// dentro de /botica/, que es HTML estático.

export function iniciaMedicion(pixel) {
  const CLAVE = 'ef-cookies' // 'si' | 'no'
  let cargado = false
  let aviso = null

  const lee = () => { try { return localStorage.getItem(CLAVE) } catch { return null } }
  const guarda = (v) => { try { localStorage.setItem(CLAVE, v) } catch { /* modo privado */ } }

  function carga() {
    if (cargado) return
    cargado = true
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    // Sin los eventos automáticos de Meta: mandarían el texto de cada botón que se
    // pulsa, y en los autodiagnósticos eso son las respuestas. Solo visita y Lead.
    window.fbq('set', 'autoConfig', false, pixel)
    // El autodiagnóstico se abre sin cambiar de página: que no cuente otra visita.
    window.fbq.disablePushState = true
    window.fbq('init', pixel)
    window.fbq('track', 'PageView')
  }

  function estilos() {
    if (document.getElementById('ef-ck-css')) return
    const css = document.createElement('style')
    css.id = 'ef-ck-css'
    css.textContent = `
.ef-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:560px;margin:0 auto;
  background:#fff;color:#1F1F1F;border:1px solid #E7DADD;border-radius:12px;padding:18px 20px;
  box-shadow:0 12px 40px rgba(42,11,20,.18);font:14px/1.5 Montserrat,system-ui,sans-serif}
.ef-ck p{margin:0 0 14px}
.ef-ck a{color:#4F1828;font-weight:600}
.ef-ck__b{display:flex;gap:10px;flex-wrap:wrap}
.ef-ck__b button{flex:1 1 140px;font:600 14px Montserrat,system-ui,sans-serif;padding:11px 16px;border-radius:999px;
  cursor:pointer;border:1.5px solid #4F1828;background:#4F1828;color:#fff}
.ef-ck__b button:focus-visible{outline:2px solid #4F1828;outline-offset:3px}
.ef-ck-conf{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}`
    document.head.appendChild(css)
  }

  function pregunta() {
    if (aviso) return
    estilos()
    aviso = document.createElement('div')
    aviso.className = 'ef-ck'
    aviso.setAttribute('role', 'dialog')
    aviso.setAttribute('aria-label', 'Cookies')
    aviso.innerHTML = '<p>Con tu permiso, usamos las cookies de Meta para saber qué anuncios traen a la gente a esta web. '
      + 'Sin él, la web funciona igual. <a href="/legales/politica-cookies/" target="_blank" rel="noopener">Política de cookies</a></p>'
      + '<div class="ef-ck__b"><button type="button" data-v="no">Rechazar</button><button type="button" data-v="si">Aceptar</button></div>'
    aviso.addEventListener('click', (e) => {
      const v = e.target.closest('button')?.dataset.v
      if (!v) return
      guarda(v)
      aviso.remove()
      aviso = null
      if (v === 'si') carga()
      // Quien retira el permiso con el píxel ya cargado: se recarga sin él.
      else if (cargado) location.reload()
    })
    document.body.appendChild(aviso)
  }

  // El enlace del pie para cambiar de opinión.
  function enlacePie() {
    estilos()
    for (const nav of document.querySelectorAll('nav[aria-label="Información legal"]')) {
      if (nav.querySelector('.ef-ck-conf')) continue
      const b = document.createElement('button')
      b.type = 'button'
      b.className = 'ef-ck-conf'
      b.textContent = 'Configurar cookies'
      b.addEventListener('click', pregunta)
      nav.appendChild(b)
    }
  }

  // Lead: cuando alguien deja sus datos. Espera un momento antes de devolver,
  // para que el aviso a Meta salga antes de que la página cambie.
  window.efLead = (formulario) => {
    if (!cargado || !window.fbq) return Promise.resolve()
    window.fbq('track', 'Lead', { content_name: formulario || '' })
    return new Promise((r) => setTimeout(r, 350))
  }

  if (!pixel) { window.efLead = () => Promise.resolve(); return }

  const empieza = () => {
    const v = lee()
    if (v === 'si') carga()
    else if (v !== 'no') pregunta()
    enlacePie()
    // El pie de React llega después: se le añade el enlace cuando aparece.
    new MutationObserver(enlacePie).observe(document.body, { childList: true, subtree: true })
  }
  if (document.body) empieza()
  else document.addEventListener('DOMContentLoaded', empieza)
}

// Para los formularios de React: no falla nunca, con o sin píxel.
export function lead(formulario) {
  return (window.efLead ? window.efLead(formulario) : Promise.resolve()).catch(() => {})
}
