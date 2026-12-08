import './propuesta.css'
import { DIFERENTE, POR_QUE_YO, OFREZCO_INTRO, OFREZCO } from './propuesta.js'
import { dos, IcoFlecha } from './comun.jsx'

// Los bloques de la web antigua, compactos y sin iconos: la numeración
// tipográfica y las líneas burdeos hacen de acento. Los usan la web larga (/)
// y el embudo (/metodocentro/); cada una pasa su acción al botón.

// «¿Qué me hace diferente?» y «¿Por qué yo?», juntos en una sección de dos
// columnas: la primera, lista numerada; la segunda, panel burdeos con el botón.
export function Diferente({ onCta, fondo = '' }) {
  return (
    <section className={`ef-section ef-prop ef-prop--dif${fondo ? ` ef-section--${fondo}` : ''}`} id="por-que-yo">
      <div className="ef-wrap ef-prop__grid">
        <div className="ef-prop__a" data-ap>
          <p className="ef-eyebrow">Trayectoria</p>
          <h2 className="ef-h2 ef-prop__h">¿Qué me hace <em>diferente?</em></h2>
          <ol className="ef-prop__lista">
            {DIFERENTE.map((t, i) => (
              <li key={t}><span className="ef-prop__n">{dos(i + 1)}</span><span>{t}</span></li>
            ))}
          </ol>
        </div>
        <div className="ef-prop__b" data-ap>
          <p className="ef-eyebrow ef-eyebrow--claro">Por qué trabajar conmigo</p>
          <h2 className="ef-h2 ef-h2--claro ef-prop__h">¿Por qué <em>yo?</em></h2>
          <ul className="ef-prop__porque">
            {POR_QUE_YO.map((t, i) => (
              <li key={t}>
                <span className="ef-prop__porque-k">{i === POR_QUE_YO.length - 1 ? 'Y porque' : 'Porque'}</span>{' '}
                {t.charAt(0).toLowerCase() + t.slice(1)}
              </li>
            ))}
          </ul>
          <button type="button" className="ef-btn ef-btn--claro ef-prop__cta" onClick={onCta}>
            ¿Quieres conseguirlo? <IcoFlecha />
          </button>
        </div>
      </div>
    </section>
  )
}

// «¿Qué ofrezco?»: entradilla y los cuatro servicios con numeral grande.
export function Ofrezco({ fondo = 'rosa' }) {
  return (
    <section className={`ef-section ef-prop${fondo ? ` ef-section--${fondo}` : ''}`} id="que-ofrezco">
      <div className="ef-wrap">
        <div className="ef-prop__cab" data-ap>
          <div>
            <p className="ef-eyebrow">Servicios</p>
            <h2 className="ef-h2 ef-prop__h">¿Qué <em>ofrezco?</em></h2>
          </div>
          <p className="ef-p ef-prop__intro">{OFREZCO_INTRO}</p>
        </div>
        <ol className="ef-prop__serv" data-ap>
          {OFREZCO.map(([t, d], i) => (
            <li key={t}>
              <span className="ef-prop__num" aria-hidden="true">{dos(i + 1)}</span>
              <div>
                <p className="ef-prop__serv-t">{t}</p>
                <p className="ef-prop__serv-d">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
