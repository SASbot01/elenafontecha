import { useEffect, useRef, useState } from 'react'
import './larga.css'
import {
  VIDEO_SRC, VIDEO_POSTER, VIDEO_MINUTOS, VIDEO_EMBED, REDES, PREGUNTA_GANCHO,
  PARA_TI, NO_ES_PARA_TI, CENTRO, METODO, DIMENSIONES, CIFRAS, CREDENCIALES, TRAYECTORIA, TE_LLEVAS, FAQ,
} from './contenido.js'
import Autodiagnostico from './Autodiagnostico.jsx'
import Legales from '../Legales.jsx'
import LogoCentro, { Isotipo } from '../elena/LogoCentro.jsx'
import { Diferente, Ofrezco } from '../elena/Propuesta.jsx'
import { ir, IcoPlay, IcoCheck, IcoFlecha } from '../elena/comun.jsx'

// Web larga de Elena Fontecha, en la raíz de elenafontecha.com: la que explica
// el método con detalle (va en la bio de Instagram). El embudo corto, con un
// solo camino, es ../ElenaValor.jsx y se sirve en /metodocentro/.
// Es la web tal como estaba el 24-nov (antes de recortarla a embudo), con la
// VSL ya alojada en la web y el teléfono obligatorio.
//
// Arriba, su pregunta central de gancho con su retrato; luego el vídeo (VSL),
// para quién es, la idea de vida + liderazgo integrados, el Método CENTRO
// (rueda interactiva), quién es Elena y el autodiagnóstico, que capta el
// lead y le da el siguiente paso: reservar la primera conversación gratuita en
// su Calendly, con nombre y correo ya rellenos.
//
// El autodiagnóstico (./elena/Autodiagnostico.jsx) envía el lead al CRM de
// Elena en HELM: pipeline «Funnel 1» (personas y empresas, cada una por su
// etapa de entrada). Textos editables en ./elena/contenido.js; preguntas y ramas en
// ./elena/diagnostico.js.
//
// Fotos: sesión de su web elenafontecha.com, recortadas en public/elena/.

const IMG = '/elena'
const ANIO = new Date().getFullYear()

// Aparición suave de los bloques marcados con data-ap al entrar en pantalla.
function useAparecer(ref) {
  useEffect(() => {
    const raiz = ref.current
    if (!raiz) return undefined
    const els = raiz.querySelectorAll('[data-ap]')
    const sinMovimiento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window) || sinMovimiento) {
      els.forEach((el) => el.classList.add('is-in'))
      return undefined
    }
    raiz.classList.add('ef-anima')
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      })
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ref])
}

function Video() {
  const ref = useRef(null)
  const [play, setPlay] = useState(false)

  if (VIDEO_SRC) {
    return (
      <div className="ef-video">
        <video
          ref={ref}
          src={VIDEO_SRC}
          poster={VIDEO_POSTER}
          controls={play}
          playsInline
          preload="metadata"
          onPlay={() => setPlay(true)}
        />
        {play ? null : (
          <button
            type="button"
            className="ef-video__poster"
            onClick={() => ref.current?.play()}
            aria-label="Reproducir el vídeo de Elena Fontecha"
          >
            <span className="ef-video__play"><IcoPlay /></span>
            <span className="ef-video__dur">{VIDEO_MINUTOS} min</span>
          </button>
        )}
      </div>
    )
  }

  const src = VIDEO_EMBED ? `${VIDEO_EMBED}${VIDEO_EMBED.includes('?') ? '&' : '?'}autoplay=1&rel=0` : ''
  return (
    <div className="ef-video">
      {play && src ? (
        <iframe
          src={src}
          title="Elena Fontecha"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className={`ef-video__poster${VIDEO_EMBED ? '' : ' is-pronto'}`}
          onClick={() => VIDEO_EMBED && setPlay(true)}
          aria-label={VIDEO_EMBED ? 'Reproducir el vídeo de Elena Fontecha' : 'El vídeo de Elena Fontecha estará disponible muy pronto'}
        >
          <img src={`${IMG}/arco-16x9.webp`} alt="" loading="lazy" width="1600" height="900" />
          <span className="ef-video__velo" />
          <span className="ef-video__play"><IcoPlay /></span>
          <span className="ef-video__rotulo">
            <span className="ef-tag">{VIDEO_EMBED ? 'Dale al play' : 'El vídeo, muy pronto'}</span>
          </span>
        </button>
      )}
    </div>
  )
}

export default function ElenaLarga() {
  const raiz = useRef(null)
  const [estado, setEstado] = useState('form') // form | ok: lo avisa el autodiagnóstico
  const [activa, setActiva] = useState(0)
  const [conSombra, setConSombra] = useState(false)
  const [pasadoHero, setPasadoHero] = useState(false)
  const [formEnPantalla, setFormEnPantalla] = useState(false)

  useAparecer(raiz)

  useEffect(() => {
    const tituloAntes = document.title
    document.title = 'Elena Fontecha · Desarrollo personal y liderazgo, integrados'
    const meta = document.querySelector('meta[name="description"]')
    const descAntes = meta?.getAttribute('content')
    meta?.setAttribute('content', 'Desarrollo personal y liderazgo, integrados. Un autodiagnóstico que se adapta a ti o a tu empresa y una primera conversación gratuita con Elena Fontecha.')
    return () => {
      document.title = tituloAntes
      if (meta && descAntes != null) meta.setAttribute('content', descAntes)
    }
  }, [])

  useEffect(() => {
    const alScroll = () => {
      setConSombra(window.scrollY > 8)
      // La barra fija de móvil no duplica el botón del hero: sale al pasarlo.
      setPasadoHero(window.scrollY > window.innerHeight * 0.85)
    }
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  // La barra fija de móvil se esconde cuando el formulario ya está a la vista.
  useEffect(() => {
    const el = document.getElementById('diagnostico')
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => setFormEnPantalla(e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const e = CENTRO[activa]

  return (
    <div className="ef-root" ref={raiz}>
      {/* ── Cabecera ─────────────────────────────────────────────────── */}
      <header className={`ef-header${conSombra ? ' is-sombra' : ''}`}>
        <div className="ef-wrap ef-header__in">
          <button type="button" className="ef-wordmark" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Isotipo /> Elena Fontecha
          </button>
          <nav className="ef-nav" aria-label="Secciones">
            <button type="button" onClick={() => ir('video')}>El vídeo</button>
            <button type="button" onClick={() => ir('metodo')}>{METODO}</button>
            <button type="button" onClick={() => ir('elena')}>Quién es Elena</button>
            <button type="button" onClick={() => ir('preguntas')}>Preguntas</button>
          </nav>
          <button type="button" className="ef-btn ef-btn--sm" onClick={() => ir('diagnostico')}>Autodiagnóstico</button>
        </div>
      </header>

      {/* ── Hero: la pregunta central ────────────────────────────────── */}
      <section className="ef-hero">
        <div className="ef-wrap ef-hero__grid">
          <div className="ef-hero__txt">
            <p className="ef-eyebrow">Desarrollo personal y liderazgo, integrados</p>
            <h1 className="ef-h1">
              Acompaño a personas y equipos a decidir qué quieren conseguir <em>y a encontrar su manera de hacerlo.</em>
            </h1>
            <p className="ef-lead">
              Se puede construir una trayectoria sólida y una vida llena de compromisos sin
              detenerse a comprobar si seguimos queriendo lo que construimos. Una decisión puede
              tener sentido por separado y, sin embargo, sumar a un conjunto que ya no responde a
              nuestras prioridades.
            </p>
            <div className="ef-hero__ctas">
              <button type="button" className="ef-btn" onClick={() => ir('diagnostico')}>
                Hacer el autodiagnóstico <IcoFlecha />
              </button>
              <button type="button" className="ef-btn ef-btn--ghost" onClick={() => ir('video')}>
                <IcoPlay /> Ver el vídeo
              </button>
            </div>
            <p className="ef-hero__cred">
              <strong>+25 años de trayectoria directiva.</strong> Ex Directora General Adjunta Ejecutiva y
              Secretaria del Consejo de Administración de PortAventura.
            </p>
          </div>
          <figure className="ef-hero__foto">
            <span className="ef-hero__bloque" aria-hidden="true" />
            <img src={`${IMG}/retrato.webp`} alt="Elena Fontecha" width="640" height="800" fetchPriority="high" />
            <figcaption className="ef-hero__tag">
              <span className="ef-tag">No hay desarrollo profesional sin desarrollo personal.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── Trayectoria (franja) ─────────────────────────────────────── */}
      <div className="ef-franja" aria-label="Trayectoria">
        <div className="ef-wrap ef-franja__in">
          <span className="ef-franja__k">Trayectoria</span>
          {TRAYECTORIA.map((t) => <span key={t} className="ef-franja__v">{t}</span>)}
        </div>
      </div>

      {/* ── El vídeo (VSL) ───────────────────────────────────────────── */}
      <section className="ef-oscuro" id="video">
        <div className="ef-wrap">
          <div className="ef-centro ef-oscuro__head" data-ap>
            <p className="ef-eyebrow ef-eyebrow--claro">El vídeo</p>
            <h2 className="ef-h2 ef-h2--claro">Antes de responder, <em>escúchala.</em></h2>
            <p className="ef-p ef-p--claro">
              En unos minutos, Elena cuenta para quién es este trabajo y cómo lo plantea.
            </p>
          </div>
          <div className="ef-oscuro__video" data-ap><Video /></div>
          {/* Las dos opciones con las que termina el VSL. La del equipo abre su
              cuestionario en el embudo corto (/metodocentro/#equipo). */}
          <div className="ef-oscuro__dos">
            <div>
              <p className="ef-eyebrow ef-eyebrow--claro">Para ti</p>
              <button type="button" className="ef-btn ef-btn--claro" onClick={() => ir('diagnostico')}>
                Ir al autodiagnóstico <IcoFlecha />
              </button>
            </div>
            <div>
              <p className="ef-eyebrow ef-eyebrow--claro">Para tu equipo</p>
              <a className="ef-btn ef-btn--claro" href="/metodocentro/#equipo">
                Cuestionario para mi equipo <IcoFlecha />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Para quién ───────────────────────────────────────────────── */}
      <section className="ef-section" id="para-quien">
        <div className="ef-wrap ef-split">
          <div className="ef-split__a" data-ap>
            <p className="ef-eyebrow">Para quién es</p>
            <h2 className="ef-h2">Para quien funciona bien y, aun así, <em>quiere revisar el rumbo.</em></h2>
            <p className="ef-p">
              No hace falta estar en crisis. Este trabajo sirve tanto para confirmar lo que quieres
              conservar como para abrir cambios pequeños o profundos.
            </p>
          </div>
          <div className="ef-split__b" data-ap>
            <ul className="ef-check">
              {PARA_TI.map((t) => (
                <li key={t}><span className="ef-check__i"><IcoCheck /></span><span>{t}</span></li>
              ))}
            </ul>
            <div className="ef-nop">
              <p className="ef-mini">No es para ti si…</p>
              <ul>{NO_ES_PARA_TI.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── La idea: una vida integrada ──────────────────────────────── */}
      <section className="ef-section ef-section--rosa">
        <div className="ef-wrap">
          <div className="ef-centro ef-estrecho" data-ap>
            <p className="ef-eyebrow">La idea</p>
            <h2 className="ef-h2">Una persona, <em>una vida integrada.</em></h2>
            <p className="ef-p">
              La manera de comprendernos, relacionarnos y afrontar lo que nos pasa interviene en
              cómo dirigimos. Y las condiciones de trabajo, los equipos y las organizaciones
              influyen en nuestra forma de vivir. Por eso aquí se trabajan juntos, desde el
              principio.
            </p>
          </div>
          <div className="ef-caso" data-ap>
            <div className="ef-caso__sit">
              <p className="ef-mini">Un caso para entenderlo</p>
              <p className="ef-caso__txt">
                Quieres recuperar tiempo y autonomía, pero concentras decisiones porque sientes que
                debes estar disponible para todo.
              </p>
            </div>
            <div className="ef-caso__planos">
              <div className="ef-caso__plano">
                <p className="ef-caso__k"><span>01</span>El trabajo personal</p>
                <p>Examina qué sostiene esa respuesta y qué quieres cambiar.</p>
              </div>
              <div className="ef-caso__plano">
                <p className="ef-caso__k"><span>02</span>El trabajo de liderazgo</p>
                <p>Revisa la delegación, los acuerdos, las capacidades del equipo y los incentivos que mantienen la dependencia.</p>
              </div>
            </div>
            <p className="ef-caso__fin"><span className="ef-tag">Las acciones atienden a los dos planos.</span></p>
          </div>
        </div>
      </section>

      {/* ── Banda: el camino ─────────────────────────────────────────── */}
      <section className="ef-camino" aria-label={METODO}>
        <img src={`${IMG}/camino.webp`} alt="" loading="lazy" width="1920" height="900" />
        <span className="ef-camino__velo" aria-hidden="true" />
        <blockquote className="ef-camino__q" data-ap>
          <p>El Método CENTRO organiza una conversación que puede retomarse <em>a lo largo de la vida.</em></p>
        </blockquote>
      </section>

      {/* ── El Método CENTRO ─────────────────────────────────────────── */}
      <section className="ef-section" id="metodo">
        <div className="ef-wrap">
          <div className="ef-metodo__head" data-ap>
            <p className="ef-eyebrow">El método</p>
            <h2 className="ef-h2">Método <span className="ef-centro-palabra">CENTRO</span>. <em>Seis pasos que miran a tu vida y a tu manera de dirigir.</em></h2>
            <p className="ef-p">
              <strong>C</strong>onocerse, <strong>E</strong>legir tu rumbo, <strong>N</strong>ombrar tus sistemas,{' '}
              <strong>T</strong>razar tu plan, <strong>R</strong>esolver y actuar y <strong>O</strong>bservar y ajustar.
              Un ciclo: su orden ayuda a comprender, pero admite retornos y distintos puntos de
              entrada. En el centro, la persona en su realidad actual, con cuatro dimensiones
              ({DIMENSIONES.join(', ').toLowerCase()}) y lo social atravesándolas todas.
            </p>
          </div>
          <div className="ef-metodo__grid">
            <div className="ef-metodo__rueda" data-ap>
              <LogoCentro activa={activa} setActiva={setActiva} />
              <p className="ef-metodo__hint">Pulsa un paso</p>
            </div>
            <ol className="ef-est" data-ap>
              {CENTRO.map((est, i) => {
                const on = i === activa
                return (
                  <li key={est.nombre} className={`ef-est__item${on ? ' is-on' : ''}`}>
                    <button type="button" className="ef-est__btn" onClick={() => setActiva(i)} aria-expanded={on}>
                      <span className="ef-est__n">{est.letra}</span>
                      <span className="ef-est__t">{est.nombre}</span>
                      <span className="ef-est__mas" aria-hidden="true" />
                    </button>
                    {on ? (
                      <div className="ef-est__body">
                        <p className="ef-est__q">«{e.pregunta}»</p>
                        <div className="ef-est__planos">
                          <div>
                            <p className="ef-mini">En tu vida</p>
                            <p>{e.vida}</p>
                          </div>
                          <div>
                            <p className="ef-mini">En tu liderazgo · {e.liderazgo}</p>
                            <p>{e.liderazgoTxt}</p>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Qué ofrezco (de su web antigua) ───────────────────────────── */}
      <Ofrezco />

      {/* ── Quién es Elena ───────────────────────────────────────────── */}
      <section className="ef-section ef-section--crema" id="elena">
        <div className="ef-wrap ef-autor">
          <figure className="ef-autor__foto" data-ap>
            <img src={`${IMG}/de-pie-4x5.webp`} alt="Elena Fontecha" loading="lazy" width="720" height="900" />
            <figcaption className="ef-autor__pie"><span className="ef-tag">Coach, mentora y senior advisor</span></figcaption>
          </figure>
          <div className="ef-autor__txt" data-ap>
            <p className="ef-eyebrow">Quién acompaña</p>
            <h2 className="ef-h2">Elena <em>Fontecha</em></h2>
            <p className="ef-p">
              Durante más de 25 años he dirigido equipos y liderado cambios. Fui Directora General
              Adjunta Ejecutiva y Secretaria del Consejo de Administración de PortAventura, diseñé el
              área de Gestión Patrimonial de Servihabitat y de Haya Real Estate, y fundé Elara
              Asociados.
            </p>
            <p className="ef-p">
              También pasé por un burnout que me enseñó, desde dentro, cómo las fortalezas de un
              directivo pueden acabar jugando en su contra. Hoy acompaño a líderes y a personas que
              funcionan, pero quieren revisar su rumbo, mirando a la vez a la persona, al equipo y al
              negocio.
            </p>
            <blockquote className="ef-quote">«En la vida corporativa no hace falta sufrir tanto.»</blockquote>
            <div className="ef-cifras">
              {CIFRAS.map((c) => (
                <div key={c.t} className="ef-cifra">
                  <span className="ef-cifra__n">{c.n}</span>
                  <span className="ef-cifra__t">{c.t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ef-wrap">
          <div className="ef-creds" data-ap>
            <div>
              <p className="ef-mini">Formación y acreditaciones</p>
              <dl className="ef-creds__list">
                {CREDENCIALES.map(([a, b]) => (
                  <div key={a + b}><dt>{a}</dt><dd>{b}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <p className="ef-mini">Hoy</p>
              <p className="ef-creds__hoy">
                Acompañamiento individual de desarrollo personal y de liderazgo, mentoría,
                evaluación con el Leadership Circle Profile® y trabajo con equipos de dirección.
                Patrona de la Fundación Mare Terra.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Qué me hace diferente + Por qué yo (de su web antigua) ───── */}
      <Diferente onCta={() => ir('diagnostico')} />

      {/* ── Qué se lleva + autodiagnóstico ───────────────────────────── */}
      <section className="ef-section" id="diagnostico">
        <div className="ef-wrap">
          <div className="ef-centro" data-ap>
            <p className="ef-eyebrow">Empieza aquí</p>
            <h2 className="ef-h2">En menos de dos minutos, tu autodiagnóstico <em>para romper tu cuello de botella.</em></h2>
            <p className="ef-p">
              Ves qué te está frenando hoy y qué mover primero para poder avanzar en las próximas semanas.
            </p>
          </div>
          <ul className="ef-pasos ef-pasos--iguales" data-ap>
            {TE_LLEVAS.map(([t, d]) => (
              <li key={t}>
                <p className="ef-pasos__t">{t}</p>
                <p className="ef-pasos__d">{d}</p>
              </li>
            ))}
          </ul>

          <div className="ef-form-grid">
            <aside className="ef-form-aside" data-ap>
              <img src={`${IMG}/arco-4x5.webp`} alt="Elena Fontecha" loading="lazy" width="720" height="900" />
            </aside>

            <div id="diagnostico-tarjeta">
              <Autodiagnostico onEstado={setEstado} origen="Web larga" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Preguntas frecuentes ─────────────────────────────────────── */}
      <section className="ef-section ef-section--rosa" id="preguntas">
        <div className="ef-wrap ef-estrecho">
          <div className="ef-centro" data-ap>
            <p className="ef-eyebrow">Preguntas</p>
            <h2 className="ef-h2">Lo que suele preguntarse <em>antes de empezar.</em></h2>
          </div>
          <div className="ef-faq" data-ap>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<span className="ef-faq__i" aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cierre ───────────────────────────────────────────────────── */}
      <section className="ef-final">
        <div className="ef-wrap ef-centro" data-ap>
          <p className="ef-eyebrow ef-eyebrow--claro">La pregunta sigue ahí</p>
          <p className="ef-final__q">«{PREGUNTA_GANCHO}»</p>
          <p className="ef-p ef-p--claro">Si te ha hecho pararte, empieza por aquí.</p>
          <button type="button" className="ef-btn ef-btn--claro" onClick={() => ir('diagnostico')}>
            Hacer el autodiagnóstico <IcoFlecha />
          </button>
        </div>
      </section>

      <footer className="ef-footer">
        <div className="ef-wrap ef-footer__in">
          <div>
            <span className="ef-wordmark ef-wordmark--pie">Elena Fontecha</span>
            <p className="ef-footer__tag">Desarrollo personal y liderazgo</p>
          </div>
          <nav className="ef-footer__redes" aria-label="Redes">
            {REDES.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">{r.nombre}</a>
            ))}
          </nav>
        </div>
        <div className="ef-wrap ef-footer__legal">
          <span>© {ANIO} Elena Fontecha</span>
          <Legales className="ef-footer__enlaces" />
        </div>
      </footer>

      {/* Barra fija en móvil: entre el hero y el formulario */}
      <div className={`ef-fija${!pasadoHero || formEnPantalla || estado === 'ok' ? ' is-oculta' : ''}`}>
        <button type="button" className="ef-btn ef-btn--full" onClick={() => ir('diagnostico')}>
          Hacer el autodiagnóstico <IcoFlecha />
        </button>
      </div>
    </div>
  )
}
