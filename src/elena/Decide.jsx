import { useEffect, useRef, useState } from 'react'
import { API_FORMULARIOS, PRIVACIDAD, CONTACTO_HORAS, ACADEMIA } from './contenido.js'
import {
  DECIDE, DIMENSIONES, PREGUNTAS, MAX_DIMENSION, MAX_TOTAL, Y_AHORA, SOBRE, resultadoDecide, respuestasDecide,
} from './decide.js'
import { dos, utmDeLaUrl, IcoCheck, IcoFlecha, IcoAtras } from './comun.jsx'

// El formulario del embudo: el lead magnet de Elena, «¿Quién decide realmente
// cómo vives?», hecho asistente. Una afirmación por pantalla, del 1 al 5 (al
// elegir se pasa sola a la siguiente); después, el contacto; y al enviar, en
// la misma pantalla, su resultado: el total, lo que dice de ella el tramo en
// el que cae, los cuatro subtotales y el aviso de que el equipo de Elena
// contacta en CONTACTO_HORAS horas. Sin más botones: ese es el siguiente paso.
//
// Preguntas, etiquetas, tramos y textos son los del PDF de Elena y viven en
// decide.js. El lead entra en el CRM por el formulario «decide» de HELM.

const TEXTO_CONSENT = 'Acepto que Elena Fontecha trate mis datos para ponerse en contacto conmigo sobre este autodiagnóstico, conforme a su política de privacidad.'
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const N = PREGUNTAS.length

const enLista = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`)

// Props opcionales:
// - onSalir: «Atrás» en la primera pregunta (la landing lo usa para volver al vídeo).
// - origen: etiqueta de origen del lead en el CRM.
export default function Decide({ onSalir, origen: origenLanding }) {
  const [r, setR] = useState({})
  const [i, setI] = useState(0) // 0…N-1 = afirmaciones · N = contacto
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [consent, setConsent] = useState(false)
  const [intento, setIntento] = useState(false) // pulsó enviar con algo sin rellenar
  const [estado, setEstado] = useState('form') // form | enviando | ok | error
  const [error, setError] = useState('')
  const [resultado, setResultado] = useState(null)
  const tarjeta = useRef(null)
  const titulo = useRef(null)
  const tocado = useRef(false)
  const avanzando = useRef(false)

  const enContacto = i >= N
  const actual = enContacto ? null : PREGUNTAS[i]
  const pct = enContacto ? 100 : Math.round((i / (N + 1)) * 100)

  // Al cambiar de paso: el foco va a la pregunta (sin saltos) y, si la tarjeta
  // se ha quedado por encima de la pantalla, se vuelve a ella. No en la carga.
  useEffect(() => {
    if (!tocado.current) return
    titulo.current?.focus({ preventScroll: true })
    const top = tarjeta.current?.getBoundingClientRect().top ?? 0
    if (top < 60) tarjeta.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [i, estado])

  const siguiente = () => { tocado.current = true; setI((x) => Math.min(N, x + 1)) }
  const atras = () => { tocado.current = true; setI((x) => Math.max(0, x - 1)) }

  function elegir(q, v) {
    if (avanzando.current) return
    avanzando.current = true
    setR((prev) => ({ ...prev, [q.key]: v }))
    setTimeout(() => { avanzando.current = false; siguiente() }, 230)
  }

  const emailOk = RE_EMAIL.test(email.trim())
  // El teléfono es obligatorio: el equipo de Elena llama a quien envía el
  // formulario. Validación tolerante: al menos 9 dígitos, se escriban como se
  // escriban (con +34, espacios, guiones o prefijo de otro país).
  const telOk = telefono.replace(/\D/g, '').length >= 9
  const completo = PREGUNTAS.every((q) => r[q.key] >= 1)
  const contactoOk = nombre.trim() && emailOk && telOk && consent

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

  async function enviar(e) {
    e.preventDefault()
    if (estado === 'enviando') return
    // No debería pasar (al contacto se llega respondiendo), pero sin las doce
    // no hay resultado: se vuelve a la primera que falte.
    if (!completo) {
      tocado.current = true
      setI(PREGUNTAS.findIndex((q) => !(r[q.key] >= 1)))
      return
    }
    if (!contactoOk) {
      setIntento(true)
      document.getElementById(faltan[0]?.id)?.focus()
      return
    }
    setEstado('enviando')
    setError('')

    const res = resultadoDecide(r)
    const resumen = `${res.total}/${MAX_TOTAL} · ${res.tramo.titulo}`
    const utm = utmDeLaUrl()
    try {
      // Petición «simple» (text/plain): no dispara la comprobación CORS previa,
      // que el servidor de HELM no contesta para dominios de fuera. La API lee
      // el cuerpo como JSON igualmente y responde con Access-Control-Allow-Origin: *.
      const resp = await fetch(API_FORMULARIOS, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          slug: 'elenafontecha',
          form: DECIDE.form,
          nombre: nombre.trim(),
          email: email.trim(),
          telefono: telefono.trim(),
          origen: `${origenLanding || 'Landing VSL'} · ${DECIDE.form}`,
          respuestas: respuestasDecide(r),
          meta: {
            origen: `${origenLanding ? `${origenLanding} (web de Elena)` : 'Web de Elena'} · ${DECIDE.form}`,
            perfil: resumen,
            url: window.location.href,
            referrer: document.referrer || '',
            consentimiento: { aceptado: true, texto: TEXTO_CONSENT, fecha: new Date().toISOString() },
            ...utm,
          },
          ...utm,
        }),
      })
      if (!resp.ok) throw new Error(String(resp.status))
      tocado.current = true
      setResultado(res)
      setEstado('ok')
      // Directa a la formación de Elena: entra sola (ya aceptó la privacidad aquí)
      // y ve arriba su resultado. Datos y resultado van en el fragmento, que no viaja al servidor.
      window.location.assign(urlAcademiaCon(res))
    } catch {
      setEstado('error')
      setError('No hemos podido enviar tus respuestas. Revisa tu conexión e inténtalo de nuevo.')
    }
  }

  const primerNombre = nombre.trim().split(/\s+/)[0] || ''
  // La formación de Elena (su academia): se entra con los datos y el resultado en el fragmento.
  function urlAcademiaCon(res) {
    const r = {
      t: res.total, m: MAX_TOTAL, ti: res.tramo.titulo, tx: res.tramo.texto, y: Y_AHORA,
      d: res.subtotales.map((s) => ({ n: s.nombre, q: s.pregunta, p: s.puntos, m: MAX_DIMENSION, b: res.bajas.some((b) => b.key === s.key) })),
    }
    const b64 = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(r)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    return `${ACADEMIA}/#${new URLSearchParams({ n: nombre.trim(), e: email.trim(), t: telefono.trim(), ok: '1', r: b64 })}`
  }

  // ── Tras el formulario: su resultado ───────────────────────────────────────
  if (estado === 'ok' && resultado) {
    const { subtotales, total, tramo, bajas } = resultado
    return (
      <div className="ef-card ef-res" ref={tarjeta}>
        <span className="ef-res__marca"><IcoCheck /></span>
        <p className="ef-eyebrow ef-res__hola">Gracias{primerNombre ? `, ${primerNombre}` : ''}</p>

        {/* 1 · El total y lo que dice el tramo en el que cae */}
        <div className="ef-dec__total">
          <p className="ef-mini">Tu resultado</p>
          <p className="ef-dec__num" aria-label={`${total} puntos de ${MAX_TOTAL}`}>
            <strong>{total}</strong><span> / {MAX_TOTAL}</span>
          </p>
        </div>
        <h3 className="ef-h3" ref={titulo} tabIndex={-1}>{tramo.titulo}</h3>
        <p className="ef-p">{tramo.texto}</p>

        {/* 2 · Las cuatro dimensiones */}
        <div className="ef-dec__dims">
          <p className="ef-mini">Tus cuatro dimensiones</p>
          <ul>
            {subtotales.map((s) => {
              const baja = bajas.some((b) => b.key === s.key)
              return (
                <li key={s.key} className={baja ? 'is-baja' : undefined}>
                  <div className="ef-dec__dim">
                    <p className="ef-dec__dn">{s.nombre}</p>
                    <p className="ef-dec__dp">{s.puntos} <span>/ {MAX_DIMENSION}</span></p>
                  </div>
                  <div className="ef-dec__barra" aria-hidden="true">
                    <span style={{ width: `${Math.round((s.puntos / MAX_DIMENSION) * 100)}%` }} />
                  </div>
                  <p className="ef-dec__dq">{s.pregunta}</p>
                </li>
              )
            })}
          </ul>
          {bajas.length ? (
            <p className="ef-res__dim">
              {bajas.length === 1 ? 'La dimensión con menos puntos: ' : 'Las dimensiones con menos puntos: '}
              <strong>{enLista(bajas.map((b) => b.nombre.toLowerCase()))}</strong>.
            </p>
          ) : null}
        </div>

        {/* 3 · Qué pasa ahora */}
        <div className="ef-res__lectura">
          <p className="ef-mini">¿Y ahora?</p>
          {Y_AHORA.map((t) => <p className="ef-p ef-dec__carta" key={t}>{t}</p>)}
          <p className="ef-dec__firma">— Elena</p>
        </div>
        <div className="ef-res__contacto">
          <p>
            Elena ya tiene tus respuestas. <strong>En menos de {CONTACTO_HORAS} horas</strong>, el equipo de
            Elena Fontecha se pondrá en contacto contigo.
          </p>
          </div>

        <p className="ef-dec__sobre"><strong>Sobre este autodiagnóstico.</strong> {SOBRE}</p>
      </div>
    )
  }

  // ── Asistente ──────────────────────────────────────────────────────────────
  return (
    <div className="ef-card ef-wiz" ref={tarjeta}>
      <div className="ef-wiz__top">
        <p className="ef-eyebrow ef-wiz__eyebrow">Autodiagnóstico</p>
        <span className="ef-wiz__cuenta" aria-live="polite">{enContacto ? 'Último paso' : `${dos(i + 1)} / ${dos(N)}`}</span>
      </div>
      <div className="ef-prog" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progreso">
        <span style={{ width: `${pct}%` }} />
      </div>

      <div className="ef-wiz__paso" key={enContacto ? '__contacto' : actual.key}>
        {enContacto ? (
          <form onSubmit={enviar} noValidate>
            <h3 className="ef-wiz__q" ref={titulo} tabIndex={-1}>Tu resultado está listo.</h3>
            <p className="ef-wiz__sub">Déjanos tus datos y lo verás al momento.</p>
            <div className="ef-datos">
              <div className="ef-field">
                <label htmlFor="ef-nombre">Nombre</label>
                <input id="ef-nombre" className="ef-input" type="text" autoComplete="name"
                  value={nombre} onChange={(ev) => setNombre(ev.target.value)} required
                  aria-invalid={falta('ef-nombre') || undefined} />
              </div>
              <div className="ef-grid-2">
                <div className="ef-field">
                  <label htmlFor="ef-email">Correo</label>
                  <input id="ef-email" className="ef-input" type="email" autoComplete="email" inputMode="email"
                    value={email} onChange={(ev) => setEmail(ev.target.value)} required
                    aria-invalid={falta('ef-email') || undefined} />
                </div>
                <div className="ef-field">
                  <label htmlFor="ef-tel">Teléfono</label>
                  <input id="ef-tel" className="ef-input" type="tel" autoComplete="tel" inputMode="tel"
                    value={telefono} onChange={(ev) => setTelefono(ev.target.value)} required
                    aria-invalid={falta('ef-tel') || undefined} aria-describedby="ef-tel-ayuda" />
                  <p className="ef-field__ayuda" id="ef-tel-ayuda">El equipo de Elena te llamará a este número.</p>
                </div>
              </div>
            </div>
            <label className={`ef-consent${falta('ef-consent') ? ' is-falta' : ''}`}>
              <input id="ef-consent" type="checkbox" checked={consent} onChange={(ev) => setConsent(ev.target.checked)} />
              <span>
                Acepto que Elena Fontecha trate mis datos para ponerse en contacto conmigo sobre este
                autodiagnóstico, conforme a su{' '}
                <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer">política de privacidad</a>.
              </span>
            </label>
            <button className="ef-btn ef-btn--full" type="submit" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Enviando…' : <>Ver mi resultado <IcoFlecha /></>}
            </button>
            {intento && faltan.length ? (
              <p className="ef-falta" role="alert">Para enviarlo te falta: {enLista(faltan.map((f) => f.txt))}.</p>
            ) : null}
            {error ? <p className="ef-error" role="alert">{error}</p> : null}
            <p className="ef-nota">Tus respuestas las lee Elena. No se comparten con terceros.</p>
            <div className="ef-wiz__nav ef-dec__nav">
              <button type="button" className="ef-wiz__atras" onClick={atras}><IcoAtras /> Revisar mis respuestas</button>
            </div>
          </form>
        ) : (
          <>
            <p className="ef-dec__donde">
              <span>Dimensión {actual.d + 1} de {DIMENSIONES.length} · {actual.dimension.nombre}</span>
              {actual.dimension.pregunta}
            </p>
            <h3 className="ef-wiz__q" ref={titulo} tabIndex={-1}>{actual.label}</h3>
            {i === 0 ? <p className="ef-wiz__sub">{DECIDE.entrada}</p> : null}

            <div className="ef-options ef-options--escala" role="group" aria-label="Del 1 al 5">
              {actual.escala.map((txt, k) => {
                const v = k + 1
                const sel = r[actual.key] === v
                return (
                  <button
                    type="button"
                    key={v}
                    className={`ef-opt ef-opt--escala${sel ? ' is-sel' : ''}`}
                    aria-pressed={sel}
                    onClick={() => elegir(actual, v)}
                  >
                    <span className="ef-opt__num" aria-hidden="true">{v}</span>
                    <span className="ef-opt__txt"><span className="ef-opt__v">{txt}</span></span>
                  </button>
                )
              })}
            </div>

            <div className="ef-wiz__nav">
              {i > 0 || onSalir ? (
                <button type="button" className="ef-wiz__atras" onClick={i > 0 ? atras : onSalir}><IcoAtras /> Atrás</button>
              ) : <span />}
              {r[actual.key] >= 1 ? (
                <button type="button" className="ef-btn ef-btn--ghost" onClick={siguiente}>
                  Continuar <IcoFlecha />
                </button>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
