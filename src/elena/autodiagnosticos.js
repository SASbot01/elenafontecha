// Los autodiagnósticos de los PDF de Elena: uno por documento, cada uno con su
// dirección para que ManyChat mande el que toca según la palabra clave.
//
//   /metodocentro<n>/                  la landing, con su autodiagnóstico detrás
//   /metodocentro<n>#autodiagnostico   directo a las preguntas
//   /metodocentro#autodiagnostico<n>   lo mismo (se reescribe a la anterior)
//
// /metodocentro a secas sigue siendo «¿Quién decide realmente cómo vives?»
// (./decide.js).
//
// EL NÚMERO ES LA DIRECCIÓN PUBLICADA: no se reordena ni se reutiliza. Uno
// nuevo se añade al final.
//
// Preguntas, puntuación y lecturas son las de sus PDF, palabra por palabra: es
// material de Elena y aquí no se redacta (por eso hay alguna palabra que su
// guía de marca veta en lo que escribimos nosotros). Dos cambios, a propósito:
// · No se copia el «no lo va a leer nadie más» de los PDF: aquí las respuestas
//   le llegan a ella.
// · Lo que en el PDF se rellena DESPUÉS de ver la lectura no se pregunta: va
//   como texto en el resultado.
//
// Si cambian claves u opciones: `npm run formularios:pdf` y aplicar la salida en
// HELM, que descarta toda clave que el formulario no declare.

import { CUADERNOS, ESCALA, num, camposCrm, preguntasDe } from './cuadernos-def.js'

export { camposCrm, preguntasDe }

const rango = (n) => Array.from({ length: n }, (_, i) => i + 1)
const hay = (v) => String(v || '').trim()

// ── Antes de levantar la mano ────────────────────────────────────────────────
const TAREAS = 10
const mano = {
  form: 'cuaderno-mano',
  titulo: 'Antes de levantar la mano',
  sub: 'Protocolo en tres pasos para dejar de ser siempre quien se ofrece.',
  intro: 'Abre tu agenda y tu correo de la última semana. No lo hagas de memoria: la memoria pasa por alto justo lo que haces sin pensar, que es lo que estás buscando.',
  secciones: [
    {
      titulo: 'Paso 1 · Haz inventario',
      sub: 'Apunta las tareas que hiciste para el equipo y que no forman parte de tus objetivos. Al lado de cada una: ¿me la pidieron o me ofrecí yo? Y si mañana se decidiera un ascenso, ¿contaría?',
      filas: { inicial: 3, max: TAREAS, boton: 'Añadir otra tarea' },
      preguntas: rango(TAREAS).flatMap((n) => [
        { key: `tarea_${n}`, fila: n, tipo: 'linea', opcional: n > 1, label: `Tarea ${n}` },
        { key: `pedida_${n}`, fila: n, tipo: 'opcion', junto: true, opcional: n > 1, label: '¿Me la pidieron?', opciones: ['Sí', 'No, me ofrecí'] },
        { key: `contaria_${n}`, fila: n, tipo: 'opcion', junto: true, opcional: n > 1, label: '¿Contaría?', opciones: ['Sí', 'No'] },
      ]),
    },
    { titulo: 'Paso 1 · Tu inventario', preguntas: [
      { key: 'patron', tipo: 'texto', opcional: true, label: '¿Qué ves en tu lista? ¿Hay algo que se repite?' },
    ] },
    { titulo: 'Paso 2 · Los cinco segundos', sub: 'Cuando oigas «¿alguien puede…?», no contestes enseguida. Cuenta hasta cinco y hazte tres preguntas. Pruébalo con una tarea de tu inventario que suela caerte a ti.', preguntas: [
      { key: 'p2_tarea', tipo: 'linea', opcional: true, label: 'La tarea' },
      { key: 'p2_aire', tipo: 'opcion', junto: true, opcional: true, label: '¿Te la piden a ti o la preguntan al aire?', opciones: ['Me la piden a mí', 'La preguntan al aire'] },
      { key: 'p2_suma', tipo: 'opcion', junto: true, opcional: true, label: '¿Te suma o solo te quita tiempo?', opciones: ['Me suma', 'Solo me quita tiempo'] },
      { key: 'p2_quien', tipo: 'linea', opcional: true, label: 'Si no la haces tú, ¿quién la haría?' },
    ] },
    { titulo: 'Paso 3 · Propón el turno', sub: 'Si pasados los cinco segundos nadie se ofrece, no te ofrezcas tú. Propón una forma de repartirlo: «¿Lo hacemos por turnos? ¿Quién empieza esta vez?».', preguntas: [
      { key: 'p3_reunion', tipo: 'linea', opcional: true, label: '¿En qué reunión la vas a usar?' },
      { key: 'p3_frase', tipo: 'texto', opcional: true, label: 'Tu frase, con tus palabras' },
    ] },
  ],
  calculados: [{ key: 'cuenta', label: 'Inventario (calculado)' }],
  calcula(r) {
    const ts = rango(TAREAS).filter((n) => hay(r[`tarea_${n}`])).map((n) => ({ nombre: hay(r[`tarea_${n}`]), pedida: r[`pedida_${n}`], cuenta: r[`contaria_${n}`] }))
    const no = ts.filter((t) => t.cuenta === 'No')
    const nadie = no.filter((t) => t.pedida === 'No, me ofrecí')
    const tareas = (n) => `${n} ${n === 1 ? 'tarea' : 'tareas'}`
    const titulo = no.length
      ? `De ${tareas(ts.length)}, ${no.length} no ${no.length === 1 ? 'contaría' : 'contarían'}${nadie.length ? ` y ${nadie.length} de ellas no te ${nadie.length === 1 ? 'la' : 'las'} pidió nadie` : ''}`
      : `De ${tareas(ts.length)}, no has marcado ninguna que no contaría`
    return {
      etiqueta: 'Tu inventario',
      titulo,
      texto: 'No se trata de dejar de colaborar. Se trata de elegir cuándo.',
      lista: ts.map((t) => ({ nombre: t.nombre, valor: t.cuenta === 'No' ? 'No contaría' : t.cuenta === 'Sí' ? 'Contaría' : 'Sin marcar', detalle: t.pedida === 'Sí' ? 'Te la pidieron' : t.pedida ? 'Te ofreciste' : '' })),
      bloques: [
        { titulo: 'El problema', parrafos: ['Si siempre las haces tú, ese tiempo se lo quitas a algo, y normalmente es al trabajo que sí se tiene en cuenta cuando se decide quién asciende.', 'Nadie te lo va a reprochar. Pero tampoco nadie lo va a tener en cuenta cuando valoren tu trabajo. Y cada vez será más cosa tuya, porque el grupo aprende enseguida quién dice que sí.'] },
        { titulo: 'Los cinco segundos', parrafos: ['¿Me lo han pedido a mí o lo han preguntado al aire? ¿Me suma o solo me quita tiempo? Si no lo hago yo, ¿quién lo haría?', 'No se trata de negarte, sino de que tu sí sea una decisión y no un reflejo.'] },
        hay(r.p3_frase) ? { titulo: `Tu frase${hay(r.p3_reunion) ? ` · ${hay(r.p3_reunion)}` : ''}`, cita: hay(r.p3_frase) } : null,
        { titulo: 'Frases que puedes usar', parrafos: ['«¿Lo hacemos por turnos? ¿Quién empieza esta vez?»', '«La última vez lo hice yo. ¿Alguien se encarga esta?»', '«¿Y si hacemos una rueda para las actas? Así nadie tiene que estar pendiente.»', 'Si diriges tú la reunión, asigna la tarea en vez de pedir voluntarios: «Esta semana toma notas Javier y la próxima, Lucía».', 'No hace falta decir «es que voy fatal esta semana…». Con proponer el turno basta.'] },
        { titulo: 'De dónde sale esto', parrafos: ['Linda Babcock, Brenda Peyser, Lise Vesterlund y Laurie Weingart investigaron este tipo de tareas durante años y publicaron sus conclusiones en The No Club (2022). Según sus estudios, a las mujeres se les piden más, las aceptan con más frecuencia y eso les quita tiempo para el trabajo que se valora.'] },
      ].filter(Boolean),
      crm: { cuenta: titulo },
      resumen: titulo,
    }
  },
}

// ── La crítica a la que llevas semanas dándole vueltas ───────────────────────
const CRITICA_Q = [
  { key: 'q1', corta: 'Si lo ha hecho alguna vez', label: 'Quien te lo dijo, ¿ha hecho alguna vez eso que critica?', ayuda: 'Si te critican cómo llevas tu equipo: ¿ha llevado esa persona un equipo alguna vez?', opciones: ['3 · Lo ha hecho, y sabe lo que cuesta', '2 · Lo ha intentado, aunque no le saliera', '1 · Nunca lo ha hecho, ni ha estado cerca'] },
  { key: 'q2', corta: 'Si te lo dijo a ti', label: '¿Te lo dijo a ti, o lo dijo de ti?', ayuda: 'No es lo mismo dar la cara que hablar de ti cuando no estás.', opciones: ['3 · A mí, a solas', '2 · A mí, pero delante de gente', '1 · De mí — me llegó por otros'] },
  { key: 'q3', corta: 'Si hablaba de lo que hiciste', label: '¿Hablaba de lo que hiciste o de cómo eres?', ayuda: '«Ese informe llegó tarde» / «eres una desorganizada».', opciones: ['3 · De algo concreto que hice', '2 · Empezó por lo que hice y acabó en cómo soy', '1 · De cómo soy'] },
  { key: 'q4', corta: 'Si sabías qué hacer distinto', label: 'Cuando terminó de hablar, ¿sabías qué hacer distinto?', opciones: ['3 · Sí, sabía exactamente qué cambiar', '2 · Sabía que algo tenía que cambiar, pero no qué', '1 · No había nada que hacer con eso'] },
]
const CRITICA_YA = 'Sí, ya lo pensaba'
const CRITICA_LECTURAS = [
  { desde: 10, titulo: 'Se escucha', texto: 'Viene de alguien que ha estado dentro, te lo dijo a la cara y a solas, habló de algo que hiciste y te dejó sabiendo qué cambiar. Es la que duele más y la que sirve más.', salida: ['Escribe una sola cosa que vas a cambiar y el día que lo haces.'] },
  { desde: 7, titulo: 'Hay fondo, pero la forma fue mala', texto: 'La más frecuente. El contenido es cierto y la entrega fue horrible: delante de gente, por terceros, en genérico, o de alguien que no ha hecho nunca lo que critica. Sepáralas. Puedes quedarte con el fondo sin darle la razón a la forma, y decir que la forma estuvo mal sin negar el fondo. Lo que no puedes es tirar el fondo porque la forma te dolió.', salida: ['Escribe una sola cosa que vas a cambiar y el día que lo haces.'] },
  { desde: 0, titulo: 'Se archiva', texto: 'No traía información sobre ti. Traía información sobre quien la dijo. Que siga volviendo a las once de la noche no la hace más cierta: la hace más repetida.', salida: ['Escribe la frase que te dices cuando te vuelva a las once de la noche.'] },
]
const critica = {
  form: 'cuaderno-critica',
  titulo: 'La crítica a la que llevas semanas dándole vueltas',
  sub: 'Cuatro preguntas para saber si merece tu atención o merece el archivo.',
  intro: 'Una sola crítica: esa a la que llevas semanas dándole vueltas, no todas las que recuerdas. Puede venir de alguien que no te quiere y ser cierta igualmente. Esto no mide la intención de quien habla. Mide si lo que dijo te sirve.',
  secciones: [
    { titulo: 'La crítica', sub: 'Escríbela antes de analizarla. Sus palabras, no tu resumen de sus palabras.', preguntas: [
      { key: 'critica', tipo: 'texto', label: 'Lo que me dijo, con sus palabras' },
      { key: 'quien', tipo: 'linea', opcional: true, label: 'Quién lo dijo' },
      { key: 'cuanto', tipo: 'linea', opcional: true, label: 'Cuánto tiempo llevo dándole vueltas' },
    ] },
    { titulo: 'Cuatro preguntas', sub: 'Van sobre la frase que acabas de escribir y sobre quien la dijo.', preguntas: CRITICA_Q.map(({ key, label, ayuda, opciones }) => ({ key, tipo: 'opcion', label, ayuda, opciones })) },
    { titulo: 'Una pregunta más', sub: 'Esta no suma. Cambia la lectura de las otras cuatro.', preguntas: [
      { key: 'q5', tipo: 'opcion', label: 'Antes de que te lo dijeran, ¿ya lo pensabas tú?', opciones: [CRITICA_YA, 'No, se me ocurrió a mí cuando lo dijo'] },
    ] },
  ],
  calculados: [
    { key: 'total', label: 'Total (sobre 12)' },
    { key: 'resultado', label: 'Lectura (calculada)' },
    { key: 'punto_flojo', label: 'Pregunta más baja (calculada)' },
  ],
  calcula(r) {
    const dims = CRITICA_Q.map((q) => ({ nombre: q.corta, puntos: num(r[q.key]), max: 3 }))
    const total = dims.reduce((s, d) => s + d.puntos, 0)
    const lectura = CRITICA_LECTURAS.find((x) => total >= x.desde)
    const min = Math.min(...dims.map((d) => d.puntos))
    const bajas = dims.every((d) => d.puntos === min) ? [] : dims.filter((d) => d.puntos === min)
    bajas.forEach((d) => { d.baja = true })
    return {
      etiqueta: 'Tu lectura', total, max: 12, titulo: lectura.titulo, texto: lectura.texto, dims,
      bloques: [
        r.q5 === CRITICA_YA ? { titulo: 'Ya lo pensabas tú', parrafos: ['Si has marcado que ya lo pensabas tú, tu número baja de importancia. No te duele lo que dijo: te duele que alguien lo haya visto. Y entonces la conversación que tienes pendiente no es con esa persona.'] } : null,
        bajas.length ? { titulo: 'Tu punto flojo', parrafos: [`${bajas.map((d) => d.nombre).join(' · ')} (${min} de 3). Ahí está el motivo real por el que esto sigue dando vueltas, y casi nunca es el que creías.`] } : null,
        { titulo: 'La salida', parrafos: [...lectura.salida, 'Y una más: lo que vas a dejar de explicar a partir de hoy.'] },
        { titulo: 'Para cerrar', parrafos: ['No des explicaciones. Nadie te las estaba pidiendo.'] },
      ].filter(Boolean),
      crm: { total: `${total} / 12`, resultado: lectura.titulo, punto_flojo: bajas.map((d) => `${d.nombre} (${min}/3)`).join(', ') },
      resumen: `${total}/12 · ${lectura.titulo}`,
    }
  },
}

// ── La versión que llega a casa ──────────────────────────────────────────────
const MOMENTOS = [
  ['f1', 'En casa, antes de salir', 'Lo primero de la mañana.'],
  ['f2', 'La jornada', 'Reuniones, correos, la gente de fuera.'],
  ['f3', 'La vuelta', 'El coche, el metro, el camino.'],
  ['f4', 'La primera hora en casa', 'Desde que abres la puerta.'],
  ['f5', 'La noche', 'Cuando ya no queda nada por resolver.'],
]
const PACIENCIA = ESCALA(['Ninguna', 'Poca', 'La justa', 'Bastante', 'Entera'])
const version = {
  form: 'cuaderno-pensar',
  titulo: 'La versión que llega a casa',
  sub: 'Dónde se te gasta la paciencia antes de entrar por la puerta.',
  intro: 'Trabaja sobre el día de ayer, no sobre un día tipo: el de ayer, con lo que tuviera de raro.',
  secciones: [
    { titulo: 'El reparto de ayer', sub: 'Cinco momentos del día de ayer. ¿Cuánta paciencia te quedaba en cada uno?', preguntas: MOMENTOS.map(([key, label, ayuda]) => ({ key, tipo: 'escala', label, ayuda, opciones: PACIENCIA })) },
    ...[1, 2, 3].map((n) => ({
      titulo: 'Quién cobra la última ronda', sub: ['Tres personas, en el orden en que reciben tu día. Primero quien te pilla con la batería llena.', 'La segunda persona que recibe tu día.', 'Y la última.'][n - 1],
      preguntas: [
        { key: `quien_${n}`, tipo: 'linea', opcional: true, label: `${n}. Quién` },
        { key: `hora_${n}`, tipo: 'linea', opcional: true, label: 'A qué hora me pilla' },
        { key: `version_${n}`, tipo: 'linea', opcional: true, label: 'Qué versión de mí recibe' },
      ],
    })),
    { titulo: 'La pregunta que hace el trabajo', preguntas: [
      { key: 'peor_version', tipo: 'linea', opcional: true, label: 'De esas tres personas, ¿cuál se ha llevado tu peor versión más veces este mes?', ayuda: 'No la que más lo nota. La que más veces le ha tocado.' },
    ] },
    { titulo: 'La factura', sub: 'La última vez que contestaste mal en casa. Sin justificarlo y sin adornarlo.', preguntas: [
      { key: 'lo_que_dije', tipo: 'texto', opcional: true, label: 'Lo que dije, y a quién' },
      { key: 'arrastraba', tipo: 'texto', opcional: true, label: 'Lo que venía arrastrando de antes' },
      { key: 'despues', tipo: 'texto', opcional: true, label: 'Cómo me sentí después, cuando ya estaba dicho' },
      { key: 'tenia_que_ver', tipo: 'opcion', label: '¿Esa persona tenía algo que ver con lo que yo venía arrastrando?', opciones: ['Sí', 'En parte', 'Nada'] },
    ] },
  ],
  calculados: [{ key: 'caida', label: 'Dónde se te cayó (calculado)' }],
  calcula(r) {
    const dims = MOMENTOS.map(([key, nombre]) => ({ nombre, puntos: num(r[key]), max: 5 }))
    const min = Math.min(...dims.map((d) => d.puntos))
    const i = dims.findIndex((d) => d.puntos === min) // como en el PDF: si empatan, el primero del día
    dims[i].baja = true
    const caida = dims[i].nombre
    return {
      etiqueta: 'Dónde se te cayó', titulo: caida, dims,
      texto: 'La paciencia funciona como un depósito: se gasta a lo largo del día. Por eso proponerte tener más a las nueve de la noche llega tarde — a esa hora ya la has gastado casi entera.',
      bloques: [
        i === 2 ? { titulo: 'La caída está en la vuelta', parrafos: ['No llegas cansada del trabajo: llegas cansada de haber sostenido el trabajo. Es una diferencia que cambia dónde hay que intervenir.'] } : null,
        i === 1 ? { titulo: 'La caída está en la jornada', parrafos: ['Si la caída te sale siempre en la jornada y no en la vuelta, entonces esto no se arregla con un trayecto: hay algo en el día que no está bien repartido, y eso ya no es cuestión de cinco minutos.'] } : null,
        { titulo: 'Quién cobra la última ronda', parrafos: [
          hay(r.peor_version) ? `Este mes, tu peor versión se la ha llevado más veces: ${hay(r.peor_version)}.` : '',
          'Casi siempre el orden coincide con la confianza: cuanto más segura estás de que alguien no se va a ir, más abajo aparece en la lista.',
          r.tenia_que_ver === 'Nada' ? 'Has marcado «nada»: ya sabes que el problema no era esa conversación. Era la hora a la que llegó.' : '',
        ].filter(Boolean) },
        { titulo: 'Los cinco minutos de antes', parrafos: [
          'Entre salir del trabajo y abrir la puerta de tu casa hay un rato. Casi todo el mundo lo usa para seguir en el trabajo. Sales del sitio, pero no del día.',
          'Decide tres cosas: lo que vas a hacer en los últimos cinco minutos del trayecto, lo que te dices justo antes de abrir la puerta y lo que no haces al entrar (mirar el móvil, contar el día, resolver algo).',
          'Que ocurra fuera de tu cabeza: bajarte una parada antes, apagar el audio, dar una vuelta a la manzana. «Intentar relajarme» no es un plan.',
        ] },
        { titulo: 'Los tres segundos', parrafos: ['No son para calmarte — tres segundos no calman a nadie. Son para que la primera frase que sale al entrar no sea la del cansancio. Con que no sea esa, el resto de la noche ya es otra.'] },
        { titulo: 'Cómo no llegar a cero', parrafos: [
          'Siete cosas que gastan menos depósito. Elige una: siete a la vez no es un plan, es una lista de buenas intenciones.',
          '— Bloquea el hueco entre una cosa y otra. Cinco minutos en el calendario, puestos como una cita más.',
          '— Coloca lo que te cuesta. Si ya sabes qué conversación te va a costar, no la dejes para el final del día.',
          '— No contestes en caliente. Escribir el mensaje te cuesta un minuto. Darle vueltas después de enviarlo te cuesta la tarde entera.',
          '— No te lo tomes personal. Casi siempre es el día de otro y no una opinión sobre ti.',
          '— Casi nada es tan grave como parece en el momento. Lo que importa de verdad seguirá importando mañana.',
          '— Un hueco de verdad al día. Diez minutos sin auriculares, sin móvil y sin objetivo.',
          '— Deja algo para mañana a propósito. No por acumulación: elegido.',
        ] },
        { titulo: 'Para cerrar', cita: 'Los tuyos no reciben lo peor de ti porque valgan menos. Lo reciben porque llegan más tarde.' },
      ].filter(Boolean),
      crm: { caida: `${caida} (${min}/5)` },
      resumen: `Se le cae en: ${caida} (${min}/5)`,
    }
  },
}

// ── Lo que no dijiste ────────────────────────────────────────────────────────
const CALLAS = ESCALA(['Nunca me pasa', 'Rara vez', 'A veces', 'Muchas veces', 'Casi siempre'])
const EVIDENCIA = ESCALA(['Nunca ha pasado', 'Lo supongo', 'Una vez, hace mucho', 'Ha pasado alguna vez', 'Pasa a menudo'])
const EN_TRABAJO = [
  'Veo un problema en un plan y no lo digo porque ya sé cómo va a sonar.',
  'Me callo una idea por si está equivocada, o por si ya la habían pensado los demás.',
  'Digo que sí a un plazo que sé que no es realista.',
  'Antes de decir que no, monto una explicación con varias razones.',
  'Otra persona dice lo que yo pensaba, y me quedo con la sensación de haberlo perdido.',
]
const EN_CASA = [
  'Algo de la convivencia me molesta desde hace meses y todavía no lo he dicho.',
  'Digo «no pasa nada» cuando sí pasa algo.',
  'Me trago una respuesta para no montar una tensión que dure tres días.',
  'Cuento en casa lo que tendría que haber dicho en el trabajo — o al revés.',
  'Espero a que la otra persona se dé cuenta sola en vez de decirlo.',
]
const FRENA = [
  '…me toman por complicada, exigente o difícil.',
  '…resulta que estoy equivocada, y eso ya se queda ahí.',
  '…lo que digo no aporta nada, y se nota que sobra.',
  '…se enfría la relación o se rompe algo entre nosotros.',
  '…la otra persona se pone a la defensiva y no se resuelve nada.',
  '…me lo tienen en cuenta más adelante.',
]
// Los cortes, los del PDF: se calla mucho desde 30 (de 50); comprobado, por encima de 15 (de 30).
const LECTURAS_NO_DIJISTE = {
  A: ['Te callas mucho, y sobre nada comprobado', 'El caso más frecuente, con diferencia. Lo que temes no ha ocurrido nunca: lo ensayaste con mucho detalle y lo diste por hecho. No es un problema de valentía: es un pronóstico sin datos, y esos se corrigen comprobándolos una vez.'],
  B: ['Te callas mucho, y tienes motivos', 'Tu entorno penaliza de verdad, y eso ya lo has visto ocurrir. Aquí no te voy a decir que hables más: sería un mal consejo. La pregunta deja de ser cómo lo digo y pasa a ser otra: cuánto tiempo más vas a pagar el precio de estar donde estás. Mira tu subtotal más alto: si es el de casa, la conversación es con una persona. Si es el del trabajo, la conversación puede que sea contigo.'],
  C: ['Hablas, y te ha salido bien', 'Dices lo que ves y no te ha costado caro: ya tienes la prueba que a la mayoría le falta. Mira tu subtotal más bajo, porque siempre queda un resto — y suele estar en el terreno que más te importa.'],
  D: ['Hablas aunque cueste', 'Sabes lo que vale decirlo y lo dices igual: criterio sostenido, no valentía puntual. El trabajo ahora no es atreverte, es que salga más barato.'],
}
const noDijiste = {
  form: 'cuaderno-decirlo',
  titulo: 'Lo que no dijiste',
  sub: 'De la frase que te tragaste a la frase exacta que vas a decir.',
  intro: 'Este cuaderno no te va a decir que hables más. Va a medir dos cosas y cruzarlas: cuánto te callas, y qué es lo que de verdad te está frenando. Responde por cómo te has comportado, no por cómo te gustaría.',
  secciones: [
    ...[1, 2, 3].map((n) => ({
      titulo: `El inventario · Situación ${n}`, sub: 'Las tres últimas cosas que ibas a decir y no dijiste. No las más graves: las últimas.',
      preguntas: [
        { key: `iba_a_decir_${n}`, tipo: 'texto', opcional: true, label: 'Lo que iba a decir' },
        { key: `delante_${n}`, tipo: 'linea', opcional: true, label: 'Delante de quién' },
        { key: `dije_${n}`, tipo: 'linea', opcional: true, label: 'Lo que dije en su lugar (o nada)' },
        { key: `donde_${n}`, tipo: 'opcion', junto: true, opcional: true, label: 'Dónde pasó', opciones: ['Trabajo', 'Pareja', 'Familia', 'Amistades'] },
      ],
    })),
    { titulo: 'Cuánto te callas · En el trabajo', sub: 'Cuanto más alto, más te callas.', preguntas: EN_TRABAJO.map((label, i) => ({ key: `t${i + 1}`, tipo: 'escala', label, opciones: CALLAS })) },
    { titulo: 'Cuánto te callas · En casa y con los tuyos', sub: 'Cuanto más alto, más te callas.', preguntas: EN_CASA.map((label, i) => ({ key: `k${i + 1}`, tipo: 'escala', label, opciones: CALLAS })) },
    { titulo: 'Qué es lo que te frena', sub: 'Si digo lo que pienso… La pregunta no es cuál te suena. Es cuál has visto ocurrir de verdad.', preguntas: FRENA.map((label, i) => ({ key: `e${i + 1}`, tipo: 'escala', label, opciones: EVIDENCIA })) },
    { titulo: 'La etiqueta', sub: 'No es la misma fuera que en casa. Escribe la que más miedo te da en cada sitio.', preguntas: [
      { key: 'etiqueta_trabajo', tipo: 'linea', opcional: true, label: 'Mi etiqueta en el trabajo', ayuda: 'Suele ser: complicada · exigente · negativa · pesada · difícil de llevar' },
      { key: 'etiqueta_casa', tipo: 'linea', opcional: true, label: 'Mi etiqueta en casa', ayuda: 'Suele ser: la que se enfada · la que siempre saca las cosas · la que no deja pasar una' },
      { key: 'etiqueta_quien', tipo: 'linea', opcional: true, label: '¿Quién te ha dicho esa etiqueta literalmente? Con nombre y cuándo, más o menos', ayuda: 'No quién crees que la piensa: quién la ha dicho. Si te quedas en blanco, ese blanco es el dato.' },
    ] },
    { titulo: 'Lo que costó callarte · En el trabajo', sub: 'Si no te viene ninguna, deja el hueco en blanco y sigue.', preguntas: [
      { key: 'coste_trabajo', tipo: 'texto', opcional: true, label: 'Algo que salió mal después de que yo lo hubiera visto venir' },
      { key: 'coste_trabajo_quien', tipo: 'linea', opcional: true, label: 'Quién lo pagó' },
      { key: 'coste_trabajo_avise', tipo: 'linea', opcional: true, label: '¿Pude decir que lo había avisado?' },
    ] },
    { titulo: 'Lo que costó callarte · En casa', sub: 'Si no te viene ninguna, deja el hueco en blanco y sigue.', preguntas: [
      { key: 'coste_casa', tipo: 'texto', opcional: true, label: 'Algo que se instaló porque nunca lo dije' },
      { key: 'coste_casa_tiempo', tipo: 'linea', opcional: true, label: 'Cuánto lleva así' },
      { key: 'coste_casa_quien', tipo: 'linea', opcional: true, label: 'Quién lo está pagando' },
    ] },
  ],
  calculados: [
    { key: 'callas', label: 'Cuánto se calla (sobre 50)' },
    { key: 'comprobado', label: 'Lo que ha pasado de verdad (sobre 30)' },
    { key: 'terreno', label: 'Dónde se le cae la voz (calculado)' },
    { key: 'resultado', label: 'Lectura (calculada)' },
  ],
  calcula(r) {
    const suma = (p, n) => rango(n).reduce((s, i) => s + num(r[`${p}${i}`]), 0)
    const t = suma('t', 5), k = suma('k', 5), e = suma('e', 6), c = t + k
    const letra = c >= 30 ? (e <= 15 ? 'A' : 'B') : (e <= 15 ? 'C' : 'D')
    const [titulo, texto] = LECTURAS_NO_DIJISTE[letra]
    const terreno = t > k ? 'Trabajo' : k > t ? 'Casa y relaciones' : 'Los dos por igual'
    return {
      etiqueta: `Tu lectura es la ${letra}`, titulo, texto, etiquetaDims: 'Tus números',
      dims: [
        { nombre: 'Cuánto te callas', puntos: c, max: 50 },
        { nombre: 'Lo que ha pasado', puntos: e, max: 30, sub: 'De todo lo que te frena, lo que ha ocurrido de verdad.' },
        { nombre: 'En el trabajo', puntos: t, max: 25, alta: t > k },
        { nombre: 'En casa y con los tuyos', puntos: k, max: 25, alta: k > t },
      ],
      bloques: [
        { titulo: 'Dónde se te cae', parrafos: [`${terreno}. El terreno con el subtotal más alto es donde se te cae la voz. No es una impresión: es tu propio dato.`, 'Casi todas las reacciones que nos frenan no han ocurrido nunca. Las hemos ensayado con mucho detalle, que no es lo mismo.'] },
        { titulo: 'Cómo se dice', parrafos: ['Una frase que funciona tiene tres partes y siempre van en el mismo orden. Primero lo que ha pasado. Después adónde lleva. Y al final lo que pides. Nada más — ni una razón de más, ni una disculpa antes.', 'Lo que suele salir: «No sé si tiene sentido, pero igual el plazo queda un poco justo, aunque si lo veis claro por mí adelante.»'] },
        { titulo: 'La misma idea, en tres partes', cita: '«Con este alcance, el día 15 no llega. Si no movemos la fecha, entregamos sin la parte de datos. ¿Qué preferís?»' },
        { titulo: 'Ahora la tuya', parrafos: ['Coge una de las tres situaciones que has escrito — la del terreno que te ha salido más alto — y escríbela por partes, una línea cada una.', 'Comprueba que no empieza pidiendo perdón ni permiso, que no lleva ninguna razón de más y que termina en una petición concreta, no en una pregunta abierta.'] },
        { titulo: 'Y si te la reabren', parrafos: ['Si te proponen otra versión: «Lo entiendo. Aun así, lo que necesito es lo que te he dicho.»', 'Si te piden que lo justifiques: «Ya te he dicho lo que veo. ¿Qué decidimos?»', 'Si se hace el silencio: no lo llenes tú. Dura tres segundos y no pasa nada.'] },
        { titulo: 'El experimento', parrafos: ['Una frase. Un sitio y una fecha concretos. No elijas la conversación más difícil. Elige la más pequeña de las tres. Esa es la que te da el dato.', 'El mismo día, anota lo que temías que pasara y lo que pasó de verdad, uno al lado del otro.'] },
      ],
      crm: { callas: `${c} / 50 (trabajo ${t}, casa ${k})`, comprobado: `${e} / 30`, terreno, resultado: `${letra} · ${titulo}` },
      resumen: `${letra} · ${titulo} (se calla ${c}/50, comprobado ${e}/30)`,
    }
  },
}

// ── ¿Es el coaching lo que necesitas? ────────────────────────────────────────
const letraDe = (v) => String(v || '').trim().charAt(0)
const PERFILES = [
  { titulo: 'Coaching', de: ['AB', 'C', 'AD'], texto: 'Tienes recursos internos, disposición para moverte y buscas un proceso que te ayude a activarlos. El coaching es probablemente tu herramienta ahora mismo.' },
  { titulo: 'Mentoría o consultoría', de: ['AE', 'AD', 'AC'], texto: 'Buscas orientación experta o conocimiento concreto. Quieres respuestas, no solo preguntas. Completamente válido — pero es otro tipo de acompañamiento.' },
  { titulo: 'Terapia o trabajo de autoconocimiento', de: ['CD', 'B', 'B'], texto: 'Hay algo más profundo que merece atención antes de poder avanzar. No porque estés «mal» — sino porque hay una capa que el coaching no trabaja y que sería injusto ignorar.' },
]
const SIN_PERFIL = { titulo: 'Hablémoslo antes de decidir', texto: 'Tus respuestas se reparten sin un patrón claro. No te lances ni a coaching ni a terapia ni a mentoría sin antes hablarlo con alguien que pueda ayudarte a distinguir. Esa conversación, en mi experiencia, evita meses de probar caminos equivocados. Si quieres, esa conversación podemos tenerla nosotras.' }
const coaching = {
  form: 'cuaderno-coaching',
  titulo: '¿Es el coaching lo que necesitas?',
  sub: 'La guía de 3 preguntas para saber qué tipo de acompañamiento necesitas tú ahora.',
  intro: 'Léelas con calma. Marca lo que te representa de verdad — no lo que crees que debería representarte.',
  secciones: [{ titulo: 'Las 3 preguntas', preguntas: [
    { key: 'p1', tipo: 'opcion', label: '¿Qué te está pasando ahora mismo?', opciones: [
      'A. Sé lo que quiero pero no consigo moverme hacia ello.',
      'B. No sé exactamente lo que quiero, pero sé que lo que tengo ya no me basta.',
      'C. Hay algo del pasado que me pesa y que siento que me bloquea.',
      'D. Tomo decisiones y luego las deshago — no me fío de mí misma en este momento.',
      'E. Estoy bien, pero necesito estructura y dirección para avanzar.' ] },
    { key: 'p2', tipo: 'opcion', label: '¿Qué tipo de ayuda estás buscando?', ayuda: 'Quédate con la opción que más te resuene — aunque al principio todas parezcan buenas.', opciones: [
      'A. Quiero que alguien con experiencia me diga qué haría en mi lugar.',
      'B. Quiero entender de dónde vienen mis patrones y por qué los repito.',
      'C. Quiero que alguien me ayude a tomar mis propias decisiones con más claridad.',
      'D. Quiero aprender herramientas y conocimientos concretos que me faltan.' ] },
    { key: 'p3', tipo: 'opcion', label: '¿Cómo describirías tu momento ahora mismo?', ayuda: 'Marca la que más se acerque.', opciones: [
      'A. Estoy en transición: algo está cambiando o tiene que cambiar, y quiero orientación.',
      'B. Estoy agotada o en un momento emocionalmente muy intenso.',
      'C. Necesito aprender algo concreto que no sé.',
      'D. Estoy lista para moverme, solo necesito estructura y acompañamiento.' ] },
  ] }],
  calculados: [
    { key: 'resultado', label: 'Perfil (calculado)' },
    { key: 'combinacion', label: 'Combinación de respuestas (calculada)' },
  ],
  calcula(r) {
    const ls = [letraDe(r.p1), letraDe(r.p2), letraDe(r.p3)]
    const perfil = PERFILES.find((p) => p.de.every((letras, i) => ls[i] && letras.includes(ls[i]))) || SIN_PERFIL
    return {
      etiqueta: perfil === SIN_PERFIL ? 'Todavía no está claro' : 'Tu perfil es', titulo: perfil.titulo, texto: perfil.texto,
      bloques: [
        ls[1] === 'A' ? { titulo: 'Que alguien te diga qué hacer', parrafos: ['Es humano. Pero piénsalo un momento: ¿cuántas veces has recibido un buen consejo y no lo has seguido? Las decisiones que vienen de fuera se olvidan. Las que construyes tú, no.'] } : null,
        { titulo: 'El coaching es', parrafos: [
          'Un proceso orientado al futuro. Trabaja desde donde estás ahora hacia donde quieres estar. El foco es el movimiento, no el origen.',
          'Un proceso donde las respuestas son siempre tuyas. El coach no te dice qué hacer. Te hace las preguntas que tú no te estás haciendo sola.',
          'Un proceso que termina en acción. Cada sesión acaba con un compromiso concreto.',
          'Un proceso con foco y estructura. Hay un objetivo, hay un marco, hay seguimiento real.' ] },
        { titulo: 'El coaching no es', parrafos: [
          'Terapia: la terapia trabaja el pasado y el origen de tus patrones. Si hay heridas sin resolver, la terapia va primero.',
          'Mentoría: el mentor ha recorrido tu camino y te da su experiencia directa.',
          'Consultoría: el consultor te entrega soluciones. El coaching te ayuda a construir las tuyas.',
          'Autoayuda: sin frases motivadoras ni recetas genéricas.' ] },
      ].filter(Boolean),
      crm: { resultado: perfil.titulo, combinacion: ls.join(' · ') },
      resumen: `${perfil.titulo} (${ls.join('-')})`,
    }
  },
}

// ── Lo que quieres y no haces ────────────────────────────────────────────────
const quieres = {
  form: 'cuaderno-querer',
  titulo: 'Lo que quieres y no haces',
  sub: 'Las preguntas que ya tenías dentro.',
  intro: 'Responde rápido. Lo primero que te venga. Sin filtro.',
  secciones: [
    { titulo: 'Lo que te gustaría hacer', preguntas: [
      { key: 'quiero', tipo: 'texto', label: 'Una cosa que llevas tiempo queriendo hacer (puede ser pequeña o grande)' },
      { key: 'quiero_impide', tipo: 'texto', opcional: true, label: 'Qué te lo impide' },
    ] },
    { titulo: 'Lo que ya no soportas', preguntas: [
      { key: 'no_soporto', tipo: 'texto', opcional: true, label: 'Una cosa concreta de tu vida actual que si pudieras borrar mañana borrarías sin pensarlo' },
      { key: 'no_soporto_tiempo', tipo: 'linea', opcional: true, label: 'Cuánto tiempo llevas aguantándola' },
      { key: 'no_soporto_detiene', tipo: 'texto', opcional: true, label: 'Qué te ha estado deteniendo para cambiarla' },
    ] },
    { titulo: 'Lo que sabes y no dices', preguntas: [
      { key: 'callo', tipo: 'texto', opcional: true, label: 'Algo que sabes sobre ti y que todavía no le has dicho a nadie en voz alta' },
      { key: 'callo_a_quien', tipo: 'linea', opcional: true, label: 'A quién tendrías que decírselo primero' },
      { key: 'callo_por_que', tipo: 'texto', opcional: true, label: 'Por qué llevas sin decirlo' },
    ] },
    { titulo: 'Lo que estás esperando', preguntas: [
      { key: 'espero', tipo: 'texto', opcional: true, label: 'Estás esperando que pase algo concreto para moverte. Eso que esperas es' },
      { key: 'espero_tiempo', tipo: 'linea', opcional: true, label: 'Cuánto tiempo llevas esperándolo' },
      { key: 'espero_ocurrir', tipo: 'texto', opcional: true, label: 'Qué tendría que ocurrir para dejar de esperar y empezar a moverte tú' },
    ] },
    { titulo: 'Relee lo que has escrito', sub: 'No analices. No matices. Solo léelo entero. Después responde estas dos.', repaso: true, preguntas: [
      { key: 'incomoda', tipo: 'texto', opcional: true, label: 'Lo que más te incomoda al leerlo' },
      { key: 'mover_primero', tipo: 'texto', label: 'Lo que sabes que tendrías que mover primero' },
    ] },
  ],
  calculados: [{ key: 'resumen', label: 'Lo que movería primero (copiado)' }],
  calcula(r) {
    const lista = [
      ['Lo que quieres hacer', r.quiero], ['Lo que ya no soportas', r.no_soporto],
      ['Lo que sabes y no dices', r.callo], ['Lo que estás esperando', r.espero],
      ['Lo que más te incomoda al leerlo', r.incomoda],
    ].filter(([, v]) => hay(v)).map(([nombre, v]) => ({ nombre, valor: hay(v) }))
    return {
      etiqueta: 'Lo que sabes que tendrías que mover primero', titulo: hay(r.mover_primero), lista,
      texto: 'Has nombrado en unos minutos cosas que llevabas meses — o años — sin nombrar. No has resuelto nada, pero ahora está fuera de tu cabeza y dentro de una página. Lo que está en una página se puede mover. Lo que sigue dentro de la cabeza, no.',
      bloques: [
        { titulo: 'Con quién trabajo', parrafos: ['Con profesionales — sobre todo mujeres — con trayectorias sólidas que han llegado a un punto en el que todo funciona por fuera y dentro hay una sensación de estar viviendo en piloto automático. Personas que ya no necesitan que las motiven, sino que las acompañen a tomar decisiones concretas que llevan tiempo postergando.'] },
        { titulo: 'Para cerrar', cita: 'Para que pasen cosas, tienes que querer que pasen. Y antes de querer, hay que saber qué quieres.' },
      ],
      crm: { resumen: hay(r.mover_primero) },
      resumen: `Movería primero: ${hay(r.mover_primero).slice(0, 160)}`,
    }
  },
}

// ── La lista, con su número ──────────────────────────────────────────────────
// `palabra`: la que lleva cada PDF en el nombre del archivo (la de ManyChat).
// `minutos`: los que dice el propio PDF (0 = no lo dice). De la ARMADURA se quita
// la última parte («Tu prueba de 48 horas»): se rellena tras ver el resultado. `suelta`: una pregunta por pantalla
// aunque sean de escribir.
const de = (form) => CUADERNOS.find((c) => c.form === form)

export const AUTODIAGNOSTICOS = [
  { n: 1, palabra: 'MANO', minutos: 10, ...mano },
  { n: 2, palabra: 'DECIDIR', minutos: 10, sub: '20 situaciones para saber cuánta validación externa necesitas antes de tomar tu propia decisión.', ...de('cuaderno-decidir') },
  { n: 3, palabra: '', minutos: 5, sub: 'Descubre qué te frena de verdad y tenla en las próximas 48 horas.', ...de('cuaderno-conversacion') },
  { n: 4, palabra: 'AGENDA', minutos: 15, sub: 'Cinco pasos para llegar a la causa real.', ...de('cuaderno-agenda') },
  { n: 5, palabra: 'CRITICA', minutos: 10, ...critica },
  { n: 6, palabra: 'PENSAR', minutos: 10, ...version },
  { n: 7, palabra: 'REVISAR', minutos: 10, sub: 'Tres decisiones que siguen vigentes, y cuántas has vuelto a tomar.', ...de('cuaderno-decidiste') },
  { n: 8, palabra: 'DECIRLO', minutos: 15, ...noDijiste },
  { n: 9, palabra: 'COACHING', minutos: 0, ...coaching },
  { n: 10, palabra: 'ARMADURA', minutos: 5, sub: 'Qué sigues haciendo por protección y qué te está costando hoy.', ...de('cuaderno-armadura'), secciones: de('cuaderno-armadura').secciones.slice(0, -1) },
  { n: 11, palabra: 'CONVERSA', minutos: 10, suelta: true, sub: 'Un autodiagnóstico para responder de verdad a «¿qué tal?».', ...de('cuaderno-7-preguntas') },
  { n: 12, palabra: 'QUERER', minutos: 2, ...quieres },
]
export const duraDe = (a) => (a.minutos ? `Unos ${a.minutos} minutos` : `${preguntasDe(a).length} preguntas`)
export const autodiagnosticoDe = (n) => AUTODIAGNOSTICOS.find((a) => a.n === Number(n)) || null

// Las pantallas: cada escala y cada elección van solas; lo de escribir que va
// seguido (y las elecciones cortas, `junto`) comparte pantalla.
export function pantallasDe(a) {
  const out = []
  for (const seccion of a.secciones) {
    let grupo = []
    const cierra = () => { if (grupo.length) { out.push({ seccion, preguntas: grupo }); grupo = [] } }
    for (const q of seccion.preguntas) {
      if (q.tipo === 'escala' || (q.tipo === 'opcion' && !q.junto) || a.suelta) { cierra(); out.push({ seccion, preguntas: [q] }) } else grupo.push(q)
    }
    cierra()
  }
  return out
}
