// «¿Quién decide realmente cómo vives?»: el lead magnet de Elena (PARAR)
// convertido en el formulario del embudo (/metodocentro/).
//
// Todo el texto es el de su PDF (EF-LM-decide-rellenable-2), palabra por
// palabra: cuatro dimensiones, tres afirmaciones por dimensión, cada una del
// 1 al 5 con sus propias etiquetas, y tres resultados según la suma. Es
// material de Elena: aquí no se redacta. Si cambia el PDF, se cambia aquí.
//
// Por eso hay dos sitios donde este archivo no sigue las normas del resto de
// la web, a propósito: una etiqueta lleva «difuso» (palabra que su marca veta
// en los textos que escribimos nosotros) y varias van en femenino. Así están
// en su documento.
//
// Fuente única: la página pinta estas preguntas y
// scripts/gen-form-valor-elena.mjs genera desde aquí el formulario «decide» de
// helm_forms. Si cambias una clave, vuelve a lanzar el script y aplica su
// salida: el endpoint descarta toda clave que el formulario no declare.

export const DECIDE = {
  form: 'decide',
  titulo: '¿Quién decide realmente cómo vives?',
  sub: 'Descubre en 5 minutos si estás viviendo tu vida o la que otros esperan de ti',
  entrada: '4 dimensiones para que te veas con claridad. Sin juicios, sin respuestas correctas.',
}

const SIEMPRE = ['Casi nunca', 'Pocas veces', 'A veces', 'Con frecuencia', 'Casi siempre']

// `escala` va del 1 al 5, en ese orden: la posición es la puntuación.
export const DIMENSIONES = [
  {
    key: 'tiempo',
    nombre: 'Tu tiempo',
    pregunta: '¿A qué le estás dando tus horas?',
    preguntas: [
      {
        label: 'Cuando miro mi agenda de esta semana, la proporción de cosas que yo elegiría poner ahí es…',
        escala: ['Casi ninguna', 'Pocas', 'Algunas', 'Bastantes', 'La mayoría'],
      },
      {
        label: 'Cuando digo que no a algo, lo hago porque realmente no quiero hacerlo, no porque no tenga tiempo.',
        escala: SIEMPRE,
      },
      {
        label: 'Hay actividades en mi semana que me generan energía, no solo obligación.',
        escala: ['No las identifico', 'Muy pocas', 'Algunas', 'Varias', 'Sí, claramente'],
      },
    ],
  },
  {
    key: 'decisiones',
    nombre: 'Tus decisiones',
    pregunta: '¿Desde dónde decides?',
    preguntas: [
      {
        label: 'Cuando tomo una decisión importante, el criterio principal es lo que yo quiero, no lo que se espera de mí.',
        escala: SIEMPRE,
      },
      {
        label: 'Reconozco con facilidad qué decisiones tomo por convicción y cuáles por evitar conflicto o decepcionar a alguien.',
        escala: ['No lo distingo', 'Con dificultad', 'A veces', 'Bastante bien', 'Con claridad'],
      },
      {
        label: 'En los últimos 6 meses he tomado al menos una decisión importante que me generó incomodidad pero que era la mía.',
        escala: ['No', 'Creo que no', 'No estoy segura', 'Creo que sí', 'Sí, claramente'],
      },
    ],
  },
  {
    key: 'voz',
    nombre: 'Tu voz',
    pregunta: '¿Cuánto espacio ocupas?',
    preguntas: [
      {
        label: 'En los contextos importantes de mi vida (trabajo, familia, pareja), expreso lo que pienso aunque no sea lo que los demás esperan oír.',
        escala: SIEMPRE,
      },
      {
        // En el PDF esta escala ya viene dada la vuelta: guardarlas puntúa 1.
        label: 'Hay versiones de mí que solo aparecen en ciertos contextos y que en otros tengo que guardar.',
        escala: ['Casi siempre las guardo', 'Frecuentemente', 'A veces', 'Pocas veces', 'Las expreso siempre'],
      },
      {
        label: 'Cuando alguien importante para mí no está de acuerdo con mis decisiones, mantengo mi posición si estoy convencida.',
        escala: ['Casi nunca', 'Con dificultad', 'Depende', 'Generalmente sí', 'Sí, sin problema'],
      },
    ],
  },
  {
    key: 'direccion',
    nombre: 'Tu dirección',
    pregunta: '¿Sabes hacia dónde quieres ir?',
    preguntas: [
      {
        label: 'Si tu agenda de la próxima semana fuera completamente tuya — sin compromisos heredados, sin expectativas ajenas — sabrías qué pondrías en ella.',
        escala: ['No tengo idea', 'Algo intuyo, difuso', 'Tengo algunas pistas', 'Creo que sí', 'Lo sé claramente'],
      },
      {
        label: 'Cuando imagino cómo quiero que sea mi vida dentro de un tiempo, la imagen que aparece es nítida.',
        escala: ['Ninguna imagen', 'Es muy borrosa', 'Hay algo, no lo definiría', 'Bastante nítida', 'Clara y concreta'],
      },
      {
        label: 'Si pudiera cambiar algo de cómo estoy viviendo ahora mismo, ya sabría qué es.',
        escala: ['No lo sé', 'Tengo ideas muy vagas', 'Algo intuyo', 'Creo que sí', 'Sí, lo tengo claro'],
      },
    ],
  },
]

export const POR_DIMENSION = 3
export const MAX_PREGUNTA = 5
export const MAX_DIMENSION = POR_DIMENSION * MAX_PREGUNTA // 15
export const MAX_TOTAL = DIMENSIONES.length * MAX_DIMENSION // 60

// Las doce afirmaciones seguidas, cada una con su clave (`tiempo_1`…) y su
// sitio: `d` es la dimensión (desde 0) y `n` su número dentro de ella (desde 1).
export const PREGUNTAS = DIMENSIONES.flatMap((dim, d) => dim.preguntas.map((q, k) => ({
  ...q,
  key: `${dim.key}_${k + 1}`,
  d,
  n: k + 1,
  dimension: dim,
})))

// Los tres resultados del PDF, según la suma de los cuatro subtotales.
export const RESULTADOS = [
  {
    min: 12,
    max: 28,
    titulo: 'Hay mucho ruido, poca señal propia',
    texto: 'La mayor parte de lo que llena tu vida viene de fuera. No porque seas débil — sino porque llevas mucho tiempo respondiendo a lo que se espera de ti y has perdido práctica en escucharte. El primer paso no es cambiarlo todo: es empezar a distinguir qué es tuyo y qué no.',
  },
  {
    min: 29,
    max: 44,
    titulo: 'Convives con dos versiones de ti',
    texto: 'Hay momentos en que te reconoces completamente. Y otros en que actúas en piloto automático, siguiendo inercias que ya no tienen mucho que ver contigo. Estás en el punto exacto en que vale la pena pararse.',
  },
  {
    min: 45,
    max: 60,
    titulo: 'Tienes más claridad de la que crees',
    texto: 'Sabes quién eres y, en general, desde dónde decides. Lo que quizás falta es convertir esa claridad en movimiento real — pasar de saberlo a vivirlo de forma más consistente.',
  },
]

// «¿Y ahora?», del PDF. En el documento sigue con «Mándame tu resultado» (un
// correo) y «¿Hablamos?» (su Calendly y su WhatsApp): en la web el resultado ya
// le llega con el formulario y el siguiente paso es uno solo, que su equipo
// contacta (CONTACTO_HORAS en contenido.js). Por eso aquí acaba antes.
export const Y_AHORA = [
  'Mira lo que acabas de hacer.',
  'Has parado lo suficiente para responder 12 preguntas sobre ti. Y probablemente ha sido la única cosa que has hecho hoy que era solo tuya. Eso ya te dice algo.',
  'El número de puntos no es lo importante. Lo importante es que has visto, aunque sea por cinco minutos, dónde estás. Y hasta qué punto sabes — o no — dónde quieres estar.',
]

// «Sobre este documento», del PDF (sin esas dos primeras palabras, «Este
// documento», que en la web no tienen a qué referirse).
// «Sobre este documento»: el texto con el que cierran los PDF de Elena, tal cual (18-dic-2026). La frase del
// bloque 04 solo va en «Lo que decidiste una vez» (/metodocentro7), el único que pide ponerle fecha.
export const SOBRE = 'Este documento sale de mi experiencia acompañando procesos de coaching y de mi propia trayectoria. No es una verdad sobre ti: es una foto del momento en que lo has hecho. Si lo repites más adelante te saldrá otra cosa, y eso no significa que una de las dos esté mal — significa que has cambiado, o que ese día pesaba algo distinto. No es un test validado ni un diagnóstico.'
export const SOBRE_CON_FECHA = SOBRE.replace('No es un test validado', 'Por eso el bloque 04 te pide que le pongas fecha. No es un test validado')

// Cómo se guarda una respuesta en el CRM: «3 · A veces».
export const comoTexto = (q, v) => `${v} · ${q.escala[v - 1]}`

// La cuenta. `r` es { tiempo_1: 4, … } con valores del 1 al 5. Devuelve los
// cuatro subtotales, el total, el resultado que le toca y la dimensión (o las
// dimensiones, si empatan) con menos puntos. Si las cuatro salen igual, no se
// señala ninguna.
export function resultadoDecide(r) {
  const subtotales = DIMENSIONES.map((dim, d) => ({
    key: dim.key,
    nombre: dim.nombre,
    pregunta: dim.pregunta,
    puntos: PREGUNTAS.filter((q) => q.d === d).reduce((s, q) => s + (Number(r[q.key]) || 0), 0),
  }))
  const total = subtotales.reduce((s, x) => s + x.puntos, 0)
  const tramo = RESULTADOS.find((x) => total >= x.min && total <= x.max) || RESULTADOS[0]
  const minimo = Math.min(...subtotales.map((x) => x.puntos))
  const iguales = subtotales.every((x) => x.puntos === minimo)
  const bajas = iguales ? [] : subtotales.filter((x) => x.puntos === minimo)
  return { subtotales, total, tramo, bajas }
}

// Campos que no se preguntan: se calculan al enviar y van a la ficha del CRM.
export const CALCULADOS_DECIDE = [
  ...DIMENSIONES.map((dim) => ({ key: `subtotal_${dim.key}`, label: `Subtotal · ${dim.nombre} (sobre ${MAX_DIMENSION})` })),
  { key: 'total', label: `Total (sobre ${MAX_TOTAL})` },
  { key: 'resultado', label: 'Resultado (calculado)' },
  { key: 'dimension_baja', label: 'Dimensión con menos puntos (calculada)' },
]

// Lo que se manda al CRM: las doce respuestas y lo calculado.
export function respuestasDecide(r) {
  const { subtotales, total, tramo, bajas } = resultadoDecide(r)
  const out = {}
  for (const q of PREGUNTAS) out[q.key] = comoTexto(q, r[q.key])
  for (const s of subtotales) out[`subtotal_${s.key}`] = `${s.puntos} / ${MAX_DIMENSION}`
  out.total = `${total} / ${MAX_TOTAL}`
  out.resultado = `${tramo.titulo} (${tramo.min}–${tramo.max} puntos)`
  if (bajas.length) out.dimension_baja = bajas.map((x) => x.nombre).join(' y ')
  return out
}
