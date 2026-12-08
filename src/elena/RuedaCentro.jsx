import { CENTRO, METODO } from './contenido.js'

// El dibujo del Método CENTRO tal como lo enseña Elena (8-dic-2026):
// «Mi realidad» alrededor, las seis estaciones en ciclo, cada una con sus dos
// perspectivas (verde, personal, hacia dentro; negro, profesional), las flechas
// interiores entre 4, 5 y 6, y en el centro la persona con sus cuatro dimensiones.
// Cada estación se puede pulsar y abre su paso en la lista de al lado.

const C = 300
const R = 185
const rad = (g) => (g * Math.PI) / 180
const pt = (g, r) => [C + r * Math.cos(rad(g)), C + r * Math.sin(rad(g))]
const f = (n) => n.toFixed(1)
const angulo = (i) => -90 + i * 60

function arco(g0, g1, r, barrido = 1) {
  const [x0, y0] = pt(g0, r)
  const [x1, y1] = pt(g1, r)
  return `M${f(x0)} ${f(y0)} A${r} ${r} 0 0 ${barrido} ${f(x1)} ${f(y1)}`
}

function sector(g0, g1, r0, r1) {
  const [a, b] = pt(g0, r1), [c, d] = pt(g1, r1), [e, g] = pt(g1, r0), [h, k] = pt(g0, r0)
  return `M${f(a)} ${f(b)} A${r1} ${r1} 0 0 1 ${f(c)} ${f(d)} L${f(e)} ${f(g)} A${r0} ${r0} 0 0 0 ${f(h)} ${f(k)} Z`
}

// Dónde va el nombre de cada estación respecto a su círculo.
const ETIQUETA = [
  { dx: 0, dy: -36, anchor: 'middle' },
  { dx: 30, dy: -6, anchor: 'start' },
  { dx: 30, dy: -6, anchor: 'start' },
  { dx: 0, dy: 42, anchor: 'middle' },
  { dx: -30, dy: -6, anchor: 'end' },
  { dx: -30, dy: -6, anchor: 'end' },
]

const DIMS = [
  { nombre: 'FÍSICA', g: -90, color: '#F3E3E8' },
  { nombre: 'MENTAL', g: 0, color: '#ECD5DC' },
  { nombre: 'EMOCIONAL', g: 90, color: '#E4C4CE' },
  { nombre: 'ESPIRITUAL', g: 180, color: '#D7AABA' },
]

export default function RuedaCentro({ activa, setActiva }) {
  const tecla = (i) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiva(i) }
  }
  return (
    <figure className="ef-rc">
      <svg viewBox="0 0 600 600" className="ef-rc__svg" role="group" aria-label={`${METODO}: seis estaciones en ciclo alrededor de la persona, dentro de mi realidad`}>
        <defs>
          <marker id="ef-rc-negra" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1 1 L8 5 L1 9" fill="none" stroke="#1E1618" strokeWidth="1.6" />
          </marker>
          <marker id="ef-rc-burdeos" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1 1 L8 5 L1 9" fill="none" stroke="#7B2341" strokeWidth="1.6" />
          </marker>
          <path id="ef-rc-fund" d={arco(-77, -33, 238)} />
          <path id="ef-rc-real" d={arco(-112, -68, 266)} />
          <path id="ef-rc-vida" d={arco(118, 62, 274, 0)} />
        </defs>

        {/* Mi realidad */}
        <circle cx={C} cy={C} r="268" fill="none" stroke="#EEEDED" strokeWidth="30" />
        <circle cx={C} cy={C} r="285" fill="none" stroke="#A8A2A4" strokeWidth="1" strokeDasharray="3 3" />
        <text className="ef-rc__real"><textPath href="#ef-rc-real" startOffset="50%" textAnchor="middle">MI REALIDAD</textPath></text>
        <text className="ef-rc__nota"><textPath href="#ef-rc-vida" startOffset="50%" textAnchor="middle">¿puedo llevarlo a mi vida real?</textPath></text>

        {/* Fundamentos del autoliderazgo (entre 1 y 2) */}
        <path d={arco(-72, -40, 216)} fill="none" stroke="#C792A3" strokeWidth="1.6" />
        <text className="ef-rc__fund"><textPath href="#ef-rc-fund" startOffset="50%" textAnchor="middle">fundamentos del autoliderazgo</textPath></text>

        {/* El ciclo */}
        {CENTRO.map((_, i) => (
          <path key={i} d={arco(angulo(i) + 12, angulo(i + 1) - 12, R)} fill="none" stroke="#1E1618" strokeWidth="1.4" markerEnd="url(#ef-rc-negra)" />
        ))}
        {/* Flechas interiores: entre 4, 5 y 6 se puede volver a la anterior */}
        <path d={arco(203, 165, 150, 0)} fill="none" stroke="#7B2341" strokeWidth="1.4" markerEnd="url(#ef-rc-burdeos)" />
        <path d={arco(137, 103, 150, 0)} fill="none" stroke="#7B2341" strokeWidth="1.4" markerEnd="url(#ef-rc-burdeos)" />
        <text x="196" y="118" textAnchor="end" className="ef-rc__nota">si hay que cambiar algo,</text>
        <text x="196" y="132" textAnchor="end" className="ef-rc__nota">nuevo recorrido</text>

        {/* La persona y sus cuatro dimensiones */}
        {DIMS.map((d) => {
          const [x, y] = pt(d.g, 100)
          return (
            <g key={d.nombre}>
              <path d={sector(d.g - 45, d.g + 45, 62, 126)} fill={d.color} stroke="#fff" strokeWidth="4" />
              <text x={f(x)} y={f(y + 4)} textAnchor="middle" className="ef-rc__dim">{d.nombre}</text>
            </g>
          )
        })}
        <circle cx={C} cy={C} r="66" fill="#7B2341" stroke="#fff" strokeWidth="4" />
        <g fill="#fff" aria-hidden="true" transform={`translate(${C} ${C - 30}) scale(0.42)`}>
          <circle cx="0" cy="-34" r="14" />
          <path d="M-44 -20 Q-22 0 -9 -2 L-9 16 L-30 62 Q-26 66 -22 62 L0 26 L22 62 Q26 66 30 62 L9 16 L9 -2 Q22 0 44 -20 Q20 -8 0 -10 Q-20 -8 -44 -20 Z" />
        </g>
        <text x={C} y={C + 18} textAnchor="middle" className="ef-rc__persona">LA PERSONA</text>
        <text x={C} y={C + 34} textAnchor="middle" className="ef-rc__cuatro">cuatro dimensiones</text>

        {/* Las seis estaciones */}
        {CENTRO.map((e, i) => {
          const g = angulo(i)
          const [x, y] = pt(g, R)
          const on = i === activa
          const L = ETIQUETA[i]
          const [primera, ...resto] = e.nombre.split(' ')
          return (
            <g
              key={e.nombre}
              transform={`translate(${f(x)} ${f(y)})`}
              className={`ef-rc__nodo${on ? ' is-on' : ''}`}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${i + 1} · ${e.nombre}`}
              onClick={() => setActiva(i)}
              onKeyDown={tecla(i)}
            >
              <circle r="30" className="ef-rc__halo" />
              <circle r="21" fill="#1E1618" />
              {/* la mitad verde (personal) mira hacia la persona */}
              <path d="M0 -21 A21 21 0 0 0 0 21 Z" fill="#2E6B4F" transform={`rotate(${g + 90})`} />
              <circle r="13" fill="#fff" />
              <text textAnchor="middle" dy="5" className="ef-rc__num">{i + 1}</text>
              <text x={L.dx} y={L.dy} textAnchor={L.anchor} className="ef-rc__nombre">
                <tspan className="ef-rc__inicial">{primera[0]}</tspan>{primera.slice(1)}
              </text>
              {resto.length ? <text x={L.dx} y={L.dy + 17} textAnchor={L.anchor} className="ef-rc__resto">{resto.join(' ')}</text> : null}
            </g>
          )
        })}
      </svg>
      <figcaption className="ef-rc__leyenda">
        <p><span className="ef-rc__mini" aria-hidden="true" /> <strong>Cada estación tiene dos perspectivas.</strong> <b className="ef-rc__verde">Verde:</b> personal, cómo vivo, me conozco y me dirijo. <b>Negro:</b> profesional, cómo trabajo, lidero y contribuyo con otros. <i>La perspectiva profesional se apoya en la personal.</i></p>
        <p><span className="ef-rc__flecha" aria-hidden="true">⟶</span> <strong>Flechas interiores:</strong> entre las estaciones 4, 5 y 6 se puede volver a la anterior.</p>
      </figcaption>
    </figure>
  )
}
