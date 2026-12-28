import { useEffect, useRef, useState } from 'react'
import { CONTACTO_HORAS, ACADEMIA } from './contenido.js'
import {
  DECIDE, DIMENSIONES, PREGUNTAS, MAX_DIMENSION, MAX_TOTAL, Y_AHORA, resultadoDecide, respuestasDecide,
} from './decide.js'
import { dos, IcoFlecha, IcoAtras } from './comun.jsx'
import Contacto, { mandarLead, SIN_CONTACTO } from './Contacto.jsx'

// El formulario del embudo: el lead magnet de Elena, «¿Quién decide realmente
// cómo vives?», hecho asistente. Una afirmación por pantalla, del 1 al 5 (al
// se elige y se pasa con «Continuar»); después, el contacto; y al enviar, directa
// a la formación gratuita de Elena, con su resultado arriba del todo (el total, el
// tramo en el que cae, los cuatro subtotales y el aviso de que el equipo de Elena
// contacta en CONTACTO_HORAS horas). Aquí no se pinta: se veía un segundo y saltaba.
//
// Preguntas, etiquetas, tramos y textos son los del PDF de Elena y viven en
// decide.js. El lead entra en el CRM por el formulario «decide» de HELM.

const N = PREGUNTAS.length

// Props opcionales:
// - onSalir: «Atrás» en la primera pregunta (la landing lo usa para volver al vídeo).
// - origen: etiqueta de origen del lead en el CRM.
export default function Decide({ onSalir, origen: origenLanding }) {
  const [r, setR] = useState({})
  const [i, setI] = useState(0) // 0…N-1 = afirmaciones · N = contacto
  const [datos, setDatos] = useState(SIN_CONTACTO)
  const [estado, setEstado] = useState('form') // form | enviando | abriendo | error
  const [error, setError] = useState('')
  const [destino, setDestino] = useState('') // la formación, con su resultado
  const tarjeta = useRef(null)
  const titulo = useRef(null)
  const tocado = useRef(false)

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
  }, [i])

  // Si vuelve atrás desde la formación, el navegador puede enseñar esta página tal
  // como quedó: que no siga diciendo «Abriendo tu resultado…».
  useEffect(() => {
    const alVolver = (e) => { if (e.persisted) { setEstado('form'); setDestino('') } }
    window.addEventListener('pageshow', alVolver)
    return () => window.removeEventListener('pageshow', alVolver)
  }, [])

  const siguiente = () => { tocado.current = true; setI((x) => Math.min(N, x + 1)) }
  const atras = () => { tocado.current = true; setI((x) => Math.max(0, x - 1)) }

  // Elegir solo marca la respuesta: se pasa a la siguiente con «Continuar».
  function elegir(q, v) {
    setR((prev) => ({ ...prev, [q.key]: v }))
  }

  const completo = PREGUNTAS.every((q) => r[q.key] >= 1)

  async function enviar(contacto) {
    if (estado === 'enviando' || estado === 'abriendo') return
    // No debería pasar (al contacto se llega respondiendo), pero sin las doce
    // no hay resultado: se vuelve a la primera que falte.
    if (!completo) {
      tocado.current = true
      setI(PREGUNTAS.findIndex((q) => !(r[q.key] >= 1)))
      return
    }
    setEstado('enviando')
    setError('')
    const res = resultadoDecide(r)
    try {
      await mandarLead({
        form: DECIDE.form,
        contacto,
        origen: origenLanding,
        respuestas: respuestasDecide(r),
        perfil: `${res.total}/${MAX_TOTAL} · ${res.tramo.titulo}`,
      })
      // Directa a la formación de Elena: entra sola (ya aceptó la privacidad aquí)
      // y ve arriba su resultado. Datos y resultado van en el fragmento, que no viaja al servidor.
      const url = urlAcademiaCon(res, contacto)
      setDestino(url)
      setEstado('abriendo')
      window.location.replace(url)
    } catch {
      setEstado('error')
      setError('No hemos podido enviar tus respuestas. Revisa tu conexión e inténtalo de nuevo.')
    }
  }

  // La formación de Elena (su academia): se entra con los datos y el resultado en el fragmento.
  function urlAcademiaCon(res, contacto) {
    const r = {
      t: res.total, m: MAX_TOTAL, h: CONTACTO_HORAS, ti: res.tramo.titulo, tx: res.tramo.texto, y: Y_AHORA,
      d: res.subtotales.map((s) => ({ n: s.nombre, q: s.pregunta, p: s.puntos, m: MAX_DIMENSION, b: res.bajas.some((b) => b.key === s.key) })),
    }
    const b64 = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(r)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    return `${ACADEMIA}/gratis#${new URLSearchParams({ n: contacto.nombre, e: contacto.email, t: contacto.telefono, ok: '1', r: b64 })}`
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
          <Contacto titulo={titulo} valores={datos} onCambio={setDatos} enviando={estado === 'enviando'} abriendo={destino} error={error} onEnviar={enviar} onAtras={atras} />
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
                <button type="button" className="ef-btn" onClick={siguiente}>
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
