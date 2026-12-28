import { useState } from 'react'
import { API_FORMULARIOS, PRIVACIDAD } from './contenido.js'
import { lead } from '../medicion.js'
import { enLista, utmDeLaUrl, IcoFlecha, IcoAtras } from './comun.jsx'

// El último paso de los autodiagnósticos de /metodocentro (Decide.jsx y
// Cuaderno.jsx): nombre, correo, teléfono y la casilla de privacidad. Y el envío
// al CRM de Elena en HELM, igual para todos.

const TEXTO_CONSENT = 'Acepto que Elena Fontecha trate mis datos para ponerse en contacto conmigo sobre este autodiagnóstico, conforme a su política de privacidad.'
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Lanza un error si HELM no lo acepta.
export async function mandarLead({ form, contacto, origen, respuestas, perfil }) {
  const utm = utmDeLaUrl()
  // Petición «simple» (text/plain): no dispara la comprobación CORS previa,
  // que el servidor de HELM no contesta para dominios de fuera. La API lee
  // el cuerpo como JSON igualmente y responde con Access-Control-Allow-Origin: *.
  const resp = await fetch(API_FORMULARIOS, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify({
      slug: 'elenafontecha',
      form,
      ...contacto,
      origen: `${origen || 'Landing VSL'} · ${form}`,
      respuestas,
      meta: {
        origen: `${origen ? `${origen} (web de Elena)` : 'Web de Elena'} · ${form}`,
        perfil,
        url: window.location.href,
        referrer: document.referrer || '',
        consentimiento: { aceptado: true, texto: TEXTO_CONSENT, fecha: new Date().toISOString() },
        ...utm,
      },
      ...utm,
    }),
  })
  if (!resp.ok) throw new Error(String(resp.status))
  await lead(form)
}

export const SIN_CONTACTO = { nombre: '', email: '', telefono: '', consent: false }

// `valores` y `onCambio`: lo escrito, que guarda el autodiagnóstico para que no se
// pierda si vuelve a revisar sus respuestas (se empieza con SIN_CONTACTO).
// `titulo`: ref del encabezado, para llevarle el foco al llegar a este paso.
// `abriendo`: ya enviado, la dirección a la que va; el enlace es por si no se abre solo.
export default function Contacto({ titulo, valores, onCambio, enviando, abriendo, error, onEnviar, onAtras }) {
  const { nombre, email, telefono, consent } = valores
  const cambia = (clave, v) => onCambio((prev) => ({ ...prev, [clave]: v }))
  const [intento, setIntento] = useState(false) // pulsó enviar con algo sin rellenar

  const emailOk = RE_EMAIL.test(email.trim())
  // El teléfono es obligatorio: el equipo de Elena llama a quien envía el
  // formulario. Validación tolerante: al menos 9 dígitos, se escriban como se
  // escriban (con +34, espacios, guiones o prefijo de otro país).
  const telOk = telefono.replace(/\D/g, '').length >= 9

  // Lo que falta para enviar, en el orden de los campos. El botón no se
  // desactiva: si falta algo, al pulsarlo se dice qué y el foco va al primer
  // campo pendiente.
  const faltan = [
    !nombre.trim() && { id: 'ef-nombre', txt: 'tu nombre' },
    !emailOk && { id: 'ef-email', txt: email.trim() ? 'un correo válido' : 'tu correo' },
    !telOk && { id: 'ef-tel', txt: telefono.trim() ? 'un teléfono válido' : 'tu teléfono' },
    !consent && { id: 'ef-consent', txt: 'marcar la casilla de privacidad' },
  ].filter(Boolean)
  const falta = (id) => intento && faltan.some((f) => f.id === id)

  function enviar(e) {
    e.preventDefault()
    if (enviando || abriendo) return
    if (faltan.length) {
      setIntento(true)
      document.getElementById(faltan[0].id)?.focus()
      return
    }
    onEnviar({ nombre: nombre.trim(), email: email.trim(), telefono: telefono.trim() })
  }

  return (
    <form onSubmit={enviar} noValidate>
      <h3 className="ef-wiz__q" ref={titulo} tabIndex={-1}>Tu resultado está listo.</h3>
      <p className="ef-wiz__sub">Déjanos tus datos y lo verás al momento.</p>
      <div className="ef-datos">
        <div className="ef-field">
          <label htmlFor="ef-nombre">Nombre</label>
          <input id="ef-nombre" className="ef-input" type="text" autoComplete="name"
            value={nombre} onChange={(ev) => cambia('nombre', ev.target.value)} required
            aria-invalid={falta('ef-nombre') || undefined} />
        </div>
        <div className="ef-grid-2">
          <div className="ef-field">
            <label htmlFor="ef-email">Correo</label>
            <input id="ef-email" className="ef-input" type="email" autoComplete="email" inputMode="email"
              value={email} onChange={(ev) => cambia('email', ev.target.value)} required
              aria-invalid={falta('ef-email') || undefined} />
          </div>
          <div className="ef-field">
            <label htmlFor="ef-tel">Teléfono</label>
            <input id="ef-tel" className="ef-input" type="tel" autoComplete="tel" inputMode="tel"
              value={telefono} onChange={(ev) => cambia('telefono', ev.target.value)} required
              aria-invalid={falta('ef-tel') || undefined} aria-describedby="ef-tel-ayuda" />
            <p className="ef-field__ayuda" id="ef-tel-ayuda">El equipo de Elena te llamará a este número.</p>
          </div>
        </div>
      </div>
      <label className={`ef-consent${falta('ef-consent') ? ' is-falta' : ''}`}>
        <input id="ef-consent" type="checkbox" checked={consent} onChange={(ev) => cambia('consent', ev.target.checked)} />
        <span>
          Acepto que Elena Fontecha trate mis datos para ponerse en contacto conmigo sobre este
          autodiagnóstico, conforme a su{' '}
          <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer">política de privacidad</a>.
        </span>
      </label>
      <button className="ef-btn ef-btn--full" type="submit" disabled={enviando || Boolean(abriendo)}>
        {abriendo ? 'Abriendo tu resultado…' : enviando ? 'Enviando…' : <>Ver mi resultado <IcoFlecha /></>}
      </button>
      {intento && faltan.length ? (
        <p className="ef-falta" role="alert">Para enviarlo te falta: {enLista(faltan.map((f) => f.txt))}.</p>
      ) : null}
      {abriendo ? <p className="ef-nota ef-nota--tarde">¿No se abre? <a href={abriendo}>Ver mi resultado</a></p> : null}
      {error ? <p className="ef-error" role="alert">{error}</p> : null}
      <p className="ef-nota">Tus respuestas las lee Elena. No se comparten con terceros.</p>
      <div className="ef-wiz__nav ef-dec__nav">
        <button type="button" className="ef-wiz__atras" onClick={onAtras}><IcoAtras /> Revisar mis respuestas</button>
      </div>
    </form>
  )
}
