import { useEffect, useRef, useState } from 'react'
import { ACADEMIA, CONTACTO_HORAS } from './contenido.js'
import { pantallasDe, preguntasDe } from './autodiagnosticos.js'
import { SOBRE, SOBRE_CON_FECHA } from './decide.js'
import { dos, enLista, IcoCheck, IcoFlecha, IcoAtras } from './comun.jsx'
import Contacto, { mandarLead, SIN_CONTACTO } from './Contacto.jsx'

// El autodiagnóstico de cualquiera de los PDF de Elena (autodiagnosticos.js):
// el mismo asistente que Decide.jsx, pero con preguntas de escribir y de elegir
// además de las escalas. Al enviar, el lead entra en el CRM por el formulario de
// ese PDF y el resultado se ve aquí mismo, entero; debajo, un solo botón, que
// abre la formación gratuita con sus datos.

const lleno = (v) => String(v || '').trim() !== ''

// Las elecciones: con número (escala) o solo el texto.
function Opciones({ q, valor, onElegir }) {
  const escala = q.tipo === 'escala'
  if (q.junto) {
    return (
      <div className="ef-cua__chips" role="group" aria-label={q.label}>
        {q.opciones.map((o) => (
          <button type="button" key={o} className={`ef-cua__chip${valor === o ? ' is-sel' : ''}`} aria-pressed={valor === o}
            onClick={() => onElegir(valor === o ? '' : o)}>{o}</button>
        ))}
      </div>
    )
  }
  return (
    <div className="ef-options ef-options--escala" role="group" aria-label={q.label}>
      {q.opciones.map((o, k) => {
        const sel = valor === o
        return (
          <button type="button" key={o} className={`ef-opt${escala ? ' ef-opt--escala' : ''}${sel ? ' is-sel' : ''}`} aria-pressed={sel} onClick={() => onElegir(o)}>
            {escala ? <span className="ef-opt__num" aria-hidden="true">{k + 1}</span> : <span className="ef-opt__dot" aria-hidden="true" />}
            <span className="ef-opt__txt"><span className="ef-opt__v">{o.replace(/^\d · /, '')}</span></span>
          </button>
        )
      })}
    </div>
  )
}

function Campo({ q, valor, onCambio, falta, sinEtiqueta }) {
  const id = `ef-c-${q.key}`
  const ayuda = q.ayuda && !sinEtiqueta ? <p className="ef-field__ayuda" id={`${id}-a`}>{q.ayuda}</p> : null
  if (q.tipo === 'opcion') {
    return (
      <div className="ef-field" id={id} tabIndex={-1}>
        <p className="ef-cua__label">{q.label}</p>
        <Opciones q={q} valor={valor} onElegir={onCambio} />
        {ayuda}
      </div>
    )
  }
  const comun = {
    id, value: valor || '', onChange: (e) => onCambio(e.target.value),
    'aria-invalid': falta || undefined, 'aria-describedby': ayuda ? `${id}-a` : undefined,
    'aria-label': sinEtiqueta ? q.label : undefined,
  }
  return (
    <div className="ef-field">
      {sinEtiqueta ? null : <label htmlFor={id}>{q.label}</label>}
      {q.tipo === 'texto'
        ? <textarea className="ef-input ef-textarea" rows={3} maxLength={3000} {...comun} />
        : <input className="ef-input" type="text" maxLength={300} autoComplete="off" {...comun} />}
      {ayuda}
    </div>
  )
}

export default function Cuaderno({ auto, onSalir, origen }) {
  const [pantallas] = useState(() => pantallasDe(auto))
  const N = pantallas.length
  const [r, setR] = useState({})
  const [i, setI] = useState(0) // 0…N-1 = preguntas · N = contacto
  const [filas, setFilas] = useState(() => auto.secciones.find((s) => s.filas)?.filas.inicial || 0)
  const [falta, setFalta] = useState(null) // la pregunta obligatoria sin contestar
  const [datos, setDatos] = useState(SIN_CONTACTO)
  const [estado, setEstado] = useState('form') // form | enviando | ok | error
  const [error, setError] = useState('')
  const [resultado, setResultado] = useState(null)
  const tarjeta = useRef(null)
  const titulo = useRef(null)
  const tocado = useRef(false)

  const enContacto = i >= N
  const pantalla = enContacto ? null : pantallas[i]
  const pct = enContacto ? 100 : Math.round((i / (N + 1)) * 100)

  // Como en Decide.jsx: el foco a la pregunta y la tarjeta a la vista, no en la carga.
  useEffect(() => {
    if (!tocado.current) return
    titulo.current?.focus({ preventScroll: true })
    const top = tarjeta.current?.getBoundingClientRect().top ?? 0
    if (top < 60) tarjeta.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [i, estado])

  const pon = (q, v) => { setFalta(null); setR((prev) => ({ ...prev, [q.key]: v })) }
  const atras = () => { tocado.current = true; setFalta(null); setI((x) => Math.max(0, x - 1)) }
  function siguiente() {
    const pendiente = pantalla.preguntas.find((q) => !q.opcional && !lleno(r[q.key]))
    if (pendiente) {
      setFalta(pendiente)
      document.getElementById(`ef-c-${pendiente.key}`)?.focus()
      return
    }
    tocado.current = true
    setFalta(null)
    setI((x) => Math.min(N, x + 1))
  }

  async function enviar(contacto) {
    if (estado === 'enviando') return
    // No debería pasar (al contacto se llega respondiendo).
    const hueco = pantallas.findIndex((p) => p.preguntas.some((q) => !q.opcional && !lleno(r[q.key])))
    if (hueco >= 0) { tocado.current = true; setI(hueco); return }
    setEstado('enviando')
    setError('')
    const res = auto.calcula(r)
    const respuestas = Object.fromEntries(preguntasDe(auto).filter((q) => lleno(r[q.key])).map((q) => [q.key, r[q.key].trim()]))
    try {
      await mandarLead({
        form: auto.form,
        contacto,
        origen: origen || `Autodiagnóstico ${auto.n}`,
        respuestas: { ...respuestas, ...res.crm },
        perfil: res.resumen,
      })
      tocado.current = true
      setResultado(res)
      setEstado('ok')
    } catch {
      setEstado('error')
      setError('No hemos podido enviar tus respuestas. Revisa tu conexión e inténtalo de nuevo.')
    }
  }

  // ── El resultado ───────────────────────────────────────────────────────────
  if (estado === 'ok' && resultado) {
    const res = resultado
    const nombre = datos.nombre.trim().split(/\s+/)[0] || ''
    const bajas = (res.dims || []).filter((d) => d.baja)
    // Entra sola en la comunidad gratuita: ya ha aceptado la privacidad aquí. Los
    // datos van en el fragmento, que no viaja al servidor.
    const academia = `${ACADEMIA}/#${new URLSearchParams({ n: datos.nombre.trim(), e: datos.email.trim(), t: datos.telefono.trim(), ok: '1' })}`
    return (
      <div className="ef-card ef-res" ref={tarjeta}>
        <span className="ef-res__marca"><IcoCheck /></span>
        <p className="ef-eyebrow ef-res__hola">Gracias{nombre ? `, ${nombre}` : ''}</p>
        {Number.isFinite(res.total) ? (
          <div className="ef-dec__total">
            <p className="ef-mini">{res.etiqueta || 'Tu resultado'}</p>
            <p className="ef-dec__num" aria-label={`${res.total} puntos de ${res.max}`}><strong>{res.total}</strong><span> / {res.max}</span></p>
          </div>
        ) : <p className="ef-mini ef-cua__etiqueta">{res.etiqueta || 'Tu resultado'}</p>}
        <h3 className="ef-h3" ref={titulo} tabIndex={-1}>{res.titulo}</h3>
        {res.texto ? <p className="ef-p">{res.texto}</p> : null}

        {res.dims?.length ? (
          <div className="ef-dec__dims">
            <p className="ef-mini">{res.etiquetaDims || 'Tus puntos, uno a uno'}</p>
            <ul>
              {res.dims.map((d) => (
                <li key={d.nombre} className={d.baja ? 'is-baja' : undefined}>
                  <div className="ef-dec__dim">
                    <p className="ef-dec__dn">{d.nombre}</p>
                    <p className="ef-dec__dp">{d.puntos} <span>/ {d.max}</span></p>
                  </div>
                  <div className="ef-dec__barra" aria-hidden="true"><span style={{ width: `${Math.round((d.puntos / d.max) * 100)}%` }} /></div>
                  {d.sub ? <p className="ef-dec__dq">{d.sub}</p> : null}
                </li>
              ))}
            </ul>
            {bajas.length ? <p className="ef-res__dim">Con menos puntos: <strong>{enLista(bajas.map((b) => b.nombre))}</strong>.</p> : null}
          </div>
        ) : null}

        {res.lista?.length ? (
          <ul className="ef-cua__lista">
            {res.lista.map((x, k) => (
              <li key={k}><p>{x.nombre}</p><p><strong>{x.valor}</strong>{x.detalle ? <span> · {x.detalle}</span> : null}</p></li>
            ))}
          </ul>
        ) : null}

        <div className="ef-res__lectura">
          {res.bloques.map((b, k) => (
            <section className="ef-cua__bloque" key={k}>
              <p className="ef-mini">{b.titulo}</p>
              {(b.parrafos || []).map((t) => <p className="ef-p ef-dec__carta" key={t}>{t}</p>)}
              {b.cita ? <blockquote className="ef-cua__cita">{b.cita}</blockquote> : null}
            </section>
          ))}
          <p className="ef-dec__firma">— Elena</p>
        </div>

        <div className="ef-res__contacto">
          <p>
            Elena ya tiene tus respuestas. <strong>En menos de {CONTACTO_HORAS} horas</strong>, el equipo de
            Elena Fontecha se pondrá en contacto contigo.
          </p>
        </div>
        <div className="ef-res__paso">
          <p className="ef-res__paso-t">Mientras tanto, ya tienes abierta su comunidad gratuita</p>
          <p className="ef-res__paso-d">Sus clases, sus herramientas y sus lecturas. Entras con los datos que acabas de dejar.</p>
          <a className="ef-btn ef-btn--full" href={academia}>Entrar en la comunidad gratuita <IcoFlecha /></a>
        </div>
        <div className="ef-dec__sobre"><p className="ef-dec__sobre-t">Sobre este documento</p><p>{auto.n === 7 ? SOBRE_CON_FECHA : SOBRE}</p></div>
      </div>
    )
  }

  // ── Asistente ──────────────────────────────────────────────────────────────
  const sola = pantalla?.preguntas.length === 1 ? pantalla.preguntas[0] : null
  const deFilas = pantalla?.seccion.filas
  const visibles = deFilas ? pantalla.preguntas.filter((q) => q.fila <= filas) : pantalla?.preguntas
  // Lo que escribió en esta misma parte, para tenerlo delante al puntuarlo.
  const sobre = sola?.tipo === 'escala' ? r[pantalla.seccion.preguntas.find((q) => q.tipo === 'linea')?.key] : ''
  const repaso = pantalla?.seccion.repaso
    ? preguntasDe(auto).filter((q) => !pantalla.preguntas.includes(q) && lleno(r[q.key])) : []
  const puedeSeguir = !sola || sola.opcional || sola.tipo === 'texto' || sola.tipo === 'linea' || lleno(r[sola.key])

  return (
    <div className="ef-card ef-wiz" ref={tarjeta}>
      <div className="ef-wiz__top">
        <p className="ef-eyebrow ef-wiz__eyebrow">Autodiagnóstico</p>
        <span className="ef-wiz__cuenta" aria-live="polite">{enContacto ? 'Último paso' : `${dos(i + 1)} / ${dos(N)}`}</span>
      </div>
      <div className="ef-prog" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Progreso">
        <span style={{ width: `${pct}%` }} />
      </div>

      <div className="ef-wiz__paso" key={i}>
        {enContacto ? (
          <Contacto titulo={titulo} valores={datos} onCambio={setDatos} enviando={estado === 'enviando'} error={error} onEnviar={enviar} onAtras={atras} />
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); siguiente() }} noValidate>
            {i === 0 ? (
              <div className="ef-cua__intro">
                <h1>{auto.titulo}</h1>
                <p>{auto.intro}</p>
              </div>
            ) : null}
            {sola ? (
              <>
                <p className="ef-dec__donde"><span>{pantalla.seccion.titulo}</span>{pantalla.seccion.sub}</p>
                {lleno(sobre) ? <p className="ef-cua__sobre">«{sobre}»</p> : null}
                <h3 className="ef-wiz__q" ref={titulo} tabIndex={-1}>{sola.label}</h3>
                {sola.ayuda ? <p className="ef-wiz__sub">{sola.ayuda}</p> : null}
                {sola.opciones
                  ? <Opciones q={sola} valor={r[sola.key]} onElegir={(v) => pon(sola, v)} />
                  : <div className="ef-cua__campos"><Campo q={sola} valor={r[sola.key]} onCambio={(v) => pon(sola, v)} falta={falta === sola} sinEtiqueta /></div>}
              </>
            ) : (
              <>
                <h3 className="ef-wiz__q" ref={titulo} tabIndex={-1}>{pantalla.seccion.titulo}</h3>
                {pantalla.seccion.sub ? <p className="ef-wiz__sub">{pantalla.seccion.sub}</p> : null}
                {repaso.length ? (
                  <ul className="ef-cua__lista">
                    {repaso.map((q) => <li key={q.key}><p>{q.label}</p><p><strong>{r[q.key]}</strong></p></li>)}
                  </ul>
                ) : null}
                <div className={`ef-cua__campos${deFilas ? ' ef-cua__campos--filas' : ''}`}>
                  {visibles.map((q) => <Campo key={q.key} q={q} valor={r[q.key]} onCambio={(v) => pon(q, v)} falta={falta === q} />)}
                </div>
                {deFilas && filas < deFilas.max
                  ? <button type="button" className="ef-cua__mas" onClick={() => setFilas(filas + 1)}>+ {deFilas.boton}</button> : null}
              </>
            )}
            {falta ? <p className="ef-falta" role="alert">Te falta contestar: {falta.label}</p> : null}
            {i === 0 ? <p className="ef-nota ef-cua__nota">Tus respuestas las lee Elena. No se comparten con terceros.</p> : null}
            <div className="ef-wiz__nav">
              {i > 0 || onSalir ? (
                <button type="button" className="ef-wiz__atras" onClick={i > 0 ? atras : onSalir}><IcoAtras /> Atrás</button>
              ) : <span />}
              {puedeSeguir ? <button type="submit" className="ef-btn">Continuar <IcoFlecha /></button> : null}
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
