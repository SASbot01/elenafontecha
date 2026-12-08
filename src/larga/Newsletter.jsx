import { useState } from 'react'
import { API_FORMULARIOS, PRIVACIDAD } from './contenido.js'
import { utmDeLaUrl, IcoCheck, IcoFlecha } from '../elena/comun.jsx'

// La newsletter de Elena: nombre y correo. Va al CRM de Elena en HELM
// (formulario «newsletter», embudo «Funnel 1»), desde donde se le escribe.
const TEXTO_CONSENT = 'Acepto recibir por correo las cartas de Elena Fontecha y que trate mis datos para ello, conforme a su política de privacidad. Puedo darme de baja cuando quiera.'
const RE_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Newsletter() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [acepto, setAcepto] = useState(false)
  const [estado, setEstado] = useState('') // '' · enviando · ok · error
  const [aviso, setAviso] = useState('')

  async function enviar(e) {
    e.preventDefault()
    if (nombre.trim().length < 2) return setAviso('Dinos cómo te llamas.')
    if (!RE_CORREO.test(email.trim())) return setAviso('Revisa el correo.')
    if (!acepto) return setAviso('Marca la casilla para poder escribirte.')
    setAviso(''); setEstado('enviando')
    const utm = utmDeLaUrl()
    try {
      // Petición «simple» (text/plain), como el autodiagnóstico: sin comprobación CORS previa.
      const res = await fetch(API_FORMULARIOS, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          slug: 'elenafontecha', form: 'newsletter',
          nombre: nombre.trim(), email: email.trim(),
          origen: 'Web larga · newsletter', respuestas: {},
          meta: {
            origen: 'Web de Elena · newsletter', url: window.location.href, referrer: document.referrer || '',
            consentimiento: { aceptado: true, texto: TEXTO_CONSENT, fecha: new Date().toISOString() }, ...utm,
          },
          ...utm,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setEstado('ok')
    } catch {
      setEstado('error'); setAviso('No hemos podido apuntarte. Revisa tu conexión e inténtalo de nuevo.')
    }
  }

  return (
    <section className="ef-section ef-section--crema ef-news" id="newsletter">
      <div className="ef-wrap ef-news__in" data-ap>
        <div className="ef-news__txt">
          <p className="ef-eyebrow">Newsletter</p>
          <h2 className="ef-h2">Las cartas de Elena. <em>Una idea para decidir mejor, en tu correo.</em></h2>
          <p className="ef-p">Lo que voy viendo en las personas y los equipos que acompaño, y una pregunta para que la lleves a tu semana. Sin ruido: puedes darte de baja cuando quieras.</p>
        </div>
        {estado === 'ok' ? (
          <div className="ef-news__ok" role="status">
            <span className="ef-res__marca"><IcoCheck /></span>
            <p><strong>Ya estás dentro{nombre.trim() ? `, ${nombre.trim().split(/\s+/)[0]}` : ''}.</strong> La próxima carta te llega al correo.</p>
          </div>
        ) : (
          <form className="ef-news__form" onSubmit={enviar} noValidate>
            <label className="ef-news__campo">
              <span>Nombre</span>
              <input type="text" autoComplete="given-name" maxLength={60} value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Cómo te llamas" />
            </label>
            <label className="ef-news__campo">
              <span>Correo</span>
              <input type="email" autoComplete="email" maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@correo.com" />
            </label>
            <label className="ef-news__check">
              <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} />
              <span>Acepto recibir sus cartas y la <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer">política de privacidad</a>.</span>
            </label>
            {aviso ? <p className="ef-news__aviso" role="alert">{aviso}</p> : null}
            <button type="submit" className="ef-btn" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Apuntándote…' : <>Quiero recibirlas <IcoFlecha /></>}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
