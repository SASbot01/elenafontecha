// Seis de los PDF de Elena hechos formulario: las mismas preguntas, la misma
// puntuación y los mismos textos de resultado que en el documento.
//
// COPIA de web/js/cuadernos-def.js de la formación (elena-academia), donde son los
// cuadernos rellenables. Entran en el CRM por el mismo formulario de HELM en los
// dos sitios: si cambia uno, se cambia el otro y se vuelven a subir los campos.
// Los otros seis PDF y el orden de todos, en ./autodiagnosticos.js.

export const ESCALA = (etiquetas) => etiquetas.map((e, i) => `${i + 1} · ${e}`)

// ── Antes de decidir, ¿a quién miras? ──────────────────────────────────────────
const DECIDIR_DIMS = [
  { key: 'd1', nombre: 'La decisión', sub: 'cuando nadie mira', frases: [
    'Antes de decidir algo que solo me afecta a mí, se lo cuento a alguien para ver qué opina.',
    'Ya tengo la respuesta, pero saco el tema en una comida familiar a ver si coinciden conmigo.',
    'Pido una segunda opinión sobre algo que en realidad ya he decidido.',
    'Aplazo decisiones pequeñas — un viaje, un gasto, un plan — hasta que alguien de fuera me da una señal.' ] },
  { key: 'd2', nombre: 'La mirada', sub: 'lo que piensen', frases: [
    'Reviso algo que ya he entregado o enviado por si a alguien le ha parecido mal.',
    'Un comentario de pasada de mi madre, de mi pareja o de mi jefe me cambia el ánimo del día.',
    'Si nadie dice nada de algo que he hecho, doy por hecho que no ha gustado.',
    'Elijo la opción que menos me expone al juicio de otros, aunque no sea la que quiero.' ] },
  { key: 'd3', nombre: 'El no', sub: 'límites y conflicto', frases: [
    'Digo que sí a un plan o a un favor y cuelgo pensando «¿por qué he dicho que sí?».',
    'Cuando digo que no, añado tres razones para que no suene mal.',
    'Dejo pasar una conversación incómoda — en casa o en el trabajo — y luego la ensayo en la cabeza.',
    'Cambio de postura cuando quien opina lo contrario tiene más peso que yo en esa mesa.' ] },
  { key: 'd4', nombre: 'El después', sub: 'cuando ya está decidido', frases: [
    'Después de decidir, vuelvo sobre ello buscando confirmar que no me equivoqué.',
    'Cuento mi decisión en tono de disculpa, como si tuviera que justificarla.',
    'Si sale mal, tardo días en dejar de darle vueltas.',
    'Me callo una decisión para no tener que defenderla delante de mi familia.' ] },
  { key: 'd5', nombre: 'La voz', sub: 'donde importa', frases: [
    'Tengo algo que decir en una reunión o en una cena y no lo digo. Luego lo dice otro y le aplauden.',
    'Empiezo frases con «no sé si tiene sentido, pero…» o «igual me equivoco…».',
    'Espero a saber la postura del resto antes de dar la mía.',
    'Cuando me felicitan, lo rebajo: «ha sido suerte», «cualquiera lo habría hecho».' ] },
]
const DECIDIR_ESCALA = ESCALA(['Me pasa casi siempre', 'Muchas veces', 'A veces', 'Rara vez', 'No me pasa nunca'])
const DECIDIR_TRAMOS = [
  { hasta: 44, titulo: 'La sala decide por ti', texto: 'La decisión no vive dentro. Vive en la reacción de los demás. Sabes lo que quieres — pero solo lo das por válido cuando alguien te lo confirma.', semana: 'Una decisión pequeña, de las que no afectan a nadie más, tomada y ejecutada sin contársela a nadie hasta que esté hecha.' },
  { hasta: 64, titulo: 'Decides, y luego lo consultas', texto: 'Tienes criterio. Lo que no tienes todavía es permiso propio. Decides — y después abres una consulta que no busca información: busca confirmación.', semana: 'Cuando notes que vas a consultar algo ya decidido, escríbelo en un papel en vez de decirlo. Léelo al día siguiente.' },
  { hasta: 84, titulo: 'Decides sola hasta que sube la apuesta', texto: 'En tu terreno decides sin pestañear. La autonomía se cae cuando hay alguien con más peso delante, o cuando lo que está en juego se ve.', semana: 'Di tu postura la primera en la conversación que más te importe. Antes de saber la del resto.' },
  { hasta: 100, titulo: 'Decides y lo sostienes', texto: 'La opinión ajena te informa, no te gobierna. Puedes escuchar sin que te mueva y equivocarte sin que te desmonte.', semana: 'Mira tu dimensión más baja. Ahí queda un resto — y suele ser el que más caro te sale.' },
]

const decidir = {
  slug: 'cuaderno-antes-de-decidir-a-quien-miras',
  form: 'cuaderno-decidir',
  titulo: 'Antes de decidir, ¿a quién miras?',
  intro: '20 frases. Marca del 1 al 5 cuánto te pasa, sin pensarlo mucho: la primera respuesta. 1 = me pasa casi siempre · 5 = no me pasa nunca. Responde por cómo te comportas de verdad estos últimos meses, no por cómo te gustaría responder.',
  secciones: [
    ...DECIDIR_DIMS.map((d, i) => ({
      titulo: `Dimensión ${i + 1} — ${d.nombre}`, sub: d.sub,
      preguntas: d.frases.map((f, j) => ({ key: `${d.key}_${j + 1}`, tipo: 'escala', label: `${i * 4 + j + 1}. ${f}`, opciones: DECIDIR_ESCALA })),
    })),
    { titulo: 'Tres preguntas para escribir', sub: 'Opcional. Escribe hasta que se te acabe lo que tenías preparado — lo que aparece después es lo que buscas.', preguntas: [
      { key: 'voz', tipo: 'texto', opcional: true, label: '¿De quién es la voz que consultas? Ponle nombre.', ayuda: 'Puede ser una persona viva, una que ya no está, o una sala entera.' },
      { key: 'aplazada', tipo: 'texto', opcional: true, label: 'La última decisión que aplazaste esperando una señal de fuera: ¿cuál fue y qué pasó al final?', ayuda: 'Escribe la decisión, cuánto tardaste y qué precio tuvo la espera.' },
      { key: 'experimento', tipo: 'texto', opcional: true, label: 'Una decisión de esta semana que vas a tomar sin consultarla con nadie.', ayuda: 'Escríbela y ponle fecha. Ese es el experimento.' },
    ] },
  ],
  calculados: [
    { key: 'total', label: 'Puntuación global (sobre 100)' },
    { key: 'resultado', label: 'Resultado (calculado)' },
    { key: 'dimension_baja', label: 'Dimensión más baja (calculada)' },
    { key: 'asimetria', label: 'Asimetría: más alta − más baja (calculada)' },
  ],
  calcula(r) {
    const dims = DECIDIR_DIMS.map((d) => ({ nombre: d.nombre, sub: d.sub, puntos: d.frases.reduce((s, _, j) => s + num(r[`${d.key}_${j + 1}`]), 0), max: 20 }))
    const total = dims.reduce((s, d) => s + d.puntos, 0)
    const tramo = DECIDIR_TRAMOS.find((t) => total <= t.hasta)
    const min = Math.min(...dims.map((d) => d.puntos)), maxD = Math.max(...dims.map((d) => d.puntos))
    const bajas = dims.filter((d) => d.puntos === min)
    const asim = maxD - min
    bajas.forEach((d) => { d.baja = true })
    return {
      total, max: 100, titulo: tramo.titulo, texto: tramo.texto, dims,
      bloques: [
        { titulo: 'Esta semana', parrafos: [tramo.semana] },
        { titulo: 'Tu dimensión más baja', parrafos: [`${bajas.map((d) => d.nombre).join(' y ')} (${min} / 20). Ahí vive tu validación externa. No es un defecto general de seguridad — es un terreno concreto, con nombre y con gente dentro. ¿Delante de quién se te cae esa dimensión? Ponle nombre.`] },
        { titulo: 'Tu asimetría', parrafos: [`Más alta − más baja = ${asim}.`, asim >= 6
          ? 'Es de 6 o más: no tienes un problema de confianza, tienes una autonomía desigual. Eres tú en un sitio y no eres tú en otro. Y normalmente el sitio donde no eres tú es el que más te importa.'
          : 'Es de menos de 6: tu autonomía es bastante pareja entre terrenos.'] },
      ],
      crm: { total: `${total} / 100`, resultado: tramo.titulo, dimension_baja: bajas.map((d) => `${d.nombre} (${min}/20)`).join(', '), asimetria: String(asim) },
      resumen: `${total}/100 · ${tramo.titulo}`,
    }
  },
}

// ── La conversación que estás aplazando ────────────────────────────────────────
const FRENOS = [
  { key: 'f1', nombre: 'Lo que se puede romper', cita: '«¿Y si esto tensa las cosas ahora que el equipo funciona?»', frases: [
    'Lo que más me inquieta es cómo va a reaccionar la otra persona.',
    'Me pregunto si lo que voy a ganar compensa lo que puedo estropear en el equipo.',
    'Prefiero no tocar algo que, más o menos, funciona.' ],
    pasa: 'Estás haciendo una cuenta: lo que te aporta la conversación frente a lo que puede romper. Es una pregunta sensata. El problema es que la haces con datos incompletos: ves entero lo que cuesta hablar, pero no lo que cuesta callar.',
    clave: 'La tensión que trae una conversación suele durar poco. Lo que se deteriora cuando te callas, no. Y si de verdad no compensa, ya no es un freno: es una decisión. Tómala y no le des más vueltas.',
    frase: '«Quiero hablar de esto precisamente porque el equipo funciona bien y quiero que siga así.»',
    minutos: 'Haz tres columnas: «qué gano si lo hablo», «qué arriesgo si lo hablo» y «qué pasa dentro de tres meses si no lo hablo». Si la tercera pesa más que la segunda, ya tienes la respuesta.' },
  { key: 'f2', nombre: 'Ser la buena', cita: '«No quiero que piense mal de mí.»', frases: [
    'Me preocupa más cómo voy a quedar que lo que tengo que decir.',
    'Suavizo tanto el mensaje que al final no queda claro.',
    'Me cuesta aceptar que alguien se enfade conmigo, aunque la razón la tenga yo.' ],
    pasa: 'Quieres decir la verdad sin pagar el precio de decirla. No existe. Y el mensaje suavizado tiene un coste: la otra persona no entiende qué pasa y sale peor informada.',
    clave: 'Ser clara es una forma de respeto. Ser ambigua para quedar bien, no.',
    frase: '«Voy a ser directa contigo porque creo que te lo mereces.»',
    minutos: 'Escribe el mensaje en una sola frase. Sin «quizá», sin «un poco», sin «no sé si». Si al leerla no se entiende qué ha pasado, reescríbela.' },
  { key: 'f3', nombre: 'La culpa', cita: '«En el fondo, siento que es culpa mía.»', frases: [
    'Pienso que si lo hubiera hecho mejor antes, ahora no tendría que tener esta conversación.',
    'Me noto pidiendo perdón antes de haber dicho nada.',
    'Si la otra persona lo pasa mal, siento que la responsable soy yo.' ],
    pasa: 'Mezclas dos cosas: tu parte de responsabilidad y la conversación que hay que tener. La culpa te hace sentir que no tienes derecho a hablar. Pero aplazarla no repara nada.',
    clave: 'Puedes reconocer tu parte y decir lo que hay que decir. En la misma conversación.',
    frase: '«Antes de nada, quiero reconocer lo que me toca a mí. Y después, contarte lo que hay.»',
    minutos: 'Divide un papel en dos columnas: «lo que es mío» y «lo que no depende de mí». La primera la llevas para reconocerla. La segunda, para explicarla.' },
  { key: 'f4', nombre: 'El guion perfecto', cita: '«Todavía no sé cómo decirlo.»', frases: [
    'He reescrito varias veces lo que voy a decir, en la cabeza o en papel.',
    'Espero a tener todas las respuestas antes de sentarme a hablar.',
    'Me da miedo quedarme en blanco a mitad de la conversación.' ],
    pasa: 'Buscas la frase que no duela. No la hay. Cada versión que reescribes es otra semana de retraso, y la otra persona sigue sin saber.',
    clave: 'No hace falta un guion perfecto. Bastan tres cosas: decir qué ha pasado, explicar por qué y quedarte a escuchar.',
    frase: '«No lo tengo todo resuelto, pero no quería esperar más para hablarlo contigo.»',
    minutos: 'Tres frases. Ni una más. Una para qué ha pasado. Una para el porqué. Y una pregunta para abrir la escucha: «¿Cómo lo ves tú?»' },
  { key: 'f5', nombre: 'El momento que nunca llega', cita: '«Ahora no es buen momento.»', frases: [
    'Siempre encuentro un motivo para dejarlo para la semana que viene.',
    'Confío en que se resuelva sin necesidad de hablarlo.',
    'Me digo que ahora tengo cosas más urgentes.' ],
    pasa: 'No esperas el momento adecuado. Esperas a que deje de hacer falta. Y casi nunca deja de hacer falta.',
    clave: 'El mejor momento para una conversación difícil es antes de que se convierta en otra cosa.',
    frase: '«¿Tienes quince minutos esta semana? Hay algo que quiero hablar contigo.»',
    minutos: 'Manda ese mensaje hoy. Con fecha y hora. A partir de ahí ya no decides si se tiene: solo cómo.' },
]
const FRENO_ESCALA = ESCALA(['Nada que ver conmigo', 'Poco', 'A veces', 'Bastante', 'Soy yo exactamente'])

const conversacion = {
  slug: 'cuaderno-la-conversacion-que-estas-aplazando',
  form: 'cuaderno-conversacion',
  titulo: 'La conversación que estás aplazando',
  intro: 'Piensa en una conversación concreta que llevas tiempo aplazando. Una sola. Con nombre y apellido. Responde pensando en ella: del 1 (nada que ver conmigo) al 5 (soy yo exactamente).',
  secciones: [
    { titulo: 'Antes de empezar', preguntas: [{ key: 'conversacion', tipo: 'linea', opcional: true, label: 'La conversación que aplazo', ayuda: 'Con quién y de qué. Solo para ti y para Elena.' }] },
    ...FRENOS.map((f, i) => ({
      titulo: `Freno ${i + 1} · ${f.nombre}`, sub: f.cita,
      preguntas: f.frases.map((x, j) => ({ key: `${f.key}_${j + 1}`, tipo: 'escala', label: x, opciones: FRENO_ESCALA })),
    })),
  ],
  calculados: [
    { key: 'freno_principal', label: 'Freno principal (calculado)' },
    { key: 'totales', label: 'Totales por freno (calculados)' },
  ],
  calcula(r) {
    const dims = FRENOS.map((f) => ({ nombre: f.nombre, sub: f.cita, puntos: f.frases.reduce((s, _, j) => s + num(r[`${f.key}_${j + 1}`]), 0), max: 15 }))
    const top = Math.max(...dims.map((d) => d.puntos))
    const principales = FRENOS.filter((_, i) => dims[i].puntos === top)
    dims.forEach((d) => { d.alta = d.puntos === top })
    const nota = top <= 7 ? 'Ninguno pasa de 7: quizá esta conversación no te frena tanto como crees. Ponle fecha hoy.'
      : dims.every((d) => d.puntos > 11) ? 'Todos pasan de 11: no es una conversación. Es un patrón. Ya no hablamos de una conversación, sino de cómo lideras, de cómo pones límites y de cuánto te cuesta incomodar a alguien. Eso no se resuelve con una frase de apertura.'
        : principales.length > 1 ? 'Hay empate: lee los dos. Suelen ir juntos.' : ''
    return {
      max: 15, titulo: principales.map((f) => f.nombre).join(' + '), etiqueta: principales.length > 1 ? 'Tus frenos principales' : 'Tu freno principal',
      texto: nota, dims,
      bloques: principales.flatMap((f) => [
        { titulo: `${f.nombre} · Lo que está pasando`, parrafos: [f.pasa] },
        { titulo: 'La clave', parrafos: [f.clave] },
        { titulo: 'Frase para abrir', cita: f.frase },
        { titulo: 'Tus 15 minutos', parrafos: [f.minutos] },
      ]),
      crm: { freno_principal: principales.map((f) => f.nombre).join(' + ') + ` (${top}/15)`, totales: dims.map((d) => `${d.nombre} ${d.puntos}/15`).join(' · ') },
      resumen: `${principales.map((f) => f.nombre).join(' + ')} (${top}/15)`,
    }
  },
}

// ── La armadura que ya te queda pequeña ────────────────────────────────────────
const ARMADURAS = [
  { key: 'a1', nombre: 'No equivocarte', cita: '«Prefiero no hacerlo a hacerlo mal.»', frases: [
    'Retraso enseñar algo hasta que está perfecto.', 'Cuando me equivoco, le doy vueltas durante días.', 'Dejo pasar oportunidades si no tengo la seguridad de hacerlo bien.' ],
    sirvio: 'Te sirvió para ser fiable y para que nadie pudiera cuestionar tu trabajo.',
    cuesta: 'Hoy te cuesta todo lo que no llegas a enseñar: proyectos que se quedan en el cajón esperando a estar listos.',
    pregunta: 'Si hoy algo te saliera mal, ¿qué pasaría? Compáralo con lo que habría pasado entonces.',
    prueba: 'Enseña algo que esté al 80 %, ya sea un borrador, una idea o una propuesta. Y no pidas disculpas por lo que le falta.' },
  { key: 'a2', nombre: 'No necesitar a nadie', cita: '«Ya lo hago yo.»', frases: [
    'Me cuesta pedir ayuda aunque la necesite.', 'Cuando alguien me ofrece ayuda, digo que no hace falta.', 'Pocas personas saben de verdad cómo estoy.' ],
    sirvio: 'Te sirvió para no depender de nadie y para salir adelante cuando no había a quién recurrir.',
    cuesta: 'Hoy te cuesta decidir en soledad las cosas grandes y sostener relaciones en las que das y no recibes.',
    pregunta: '¿A quién podrías pedir ayuda hoy que entonces no tenías cerca?',
    prueba: 'Pide a una persona concreta una ayuda concreta, pequeña y con fecha. Y acepta su respuesta sin correr a compensarla.' },
  { key: 'a3', nombre: 'Controlar', cita: '«Si no lo reviso yo, sale mal.»', frases: [
    'Reviso o rehago lo que otras personas ya han hecho.', 'Me inquietan los planes que no dependen de mí.', 'Cuando delego, sigo encima.' ],
    sirvio: 'Te sirvió para que las cosas salieran. Cuando todo dependía de ti, tu control era la garantía.',
    cuesta: 'Hoy te cuesta tiempo, energía y la confianza de quienes trabajan contigo. Y te deja sin espacio para lo nuevo.',
    pregunta: 'Si algo saliera distinto de como lo harías tú, ¿sería tan grave como parece?',
    prueba: 'Delega una tarea y no la revises. Si sale distinta, mira si de verdad ha salido peor o solo distinta.' },
  { key: 'a4', nombre: 'Hacer lo que se espera', cita: '«Es lo que toca.»', frases: [
    'Digo que sí a cosas que no quiero hacer.', 'Al elegir, pienso antes en qué dirán que en qué quiero.', 'Llevo tiempo aplazando algo que es solo para mí.' ],
    sirvio: 'Te sirvió para encajar, para ganarte un sitio y para que te valoraran.',
    cuesta: 'Hoy te cuesta una vida bien organizada alrededor de lo que necesitan los demás, mientras lo tuyo siempre queda para después.',
    pregunta: '¿De quién es la expectativa que sigues cumpliendo? ¿Esa persona todavía lo espera?',
    prueba: 'Di que no a algo que «toca» y dedica ese tiempo a algo que llevas aplazando.' },
]
const ARMADURA_ESCALA = ESCALA(['Nunca', 'Pocas veces', 'A veces', 'A menudo', 'Casi siempre'])

const armadura = {
  slug: 'cuaderno-la-armadura-que-ya-te-queda-pequena',
  form: 'cuaderno-armadura',
  titulo: 'La armadura que ya te queda pequeña',
  intro: 'Puntúa cada afirmación del 1 al 5. Piensa en los últimos tres meses, no en cómo te gustaría ser. 1 Nunca · 2 Pocas veces · 3 A veces · 4 A menudo · 5 Casi siempre.',
  secciones: [
    ...ARMADURAS.map((a, i) => ({
      titulo: `Armadura ${i + 1}: ${a.nombre}`, sub: a.cita,
      preguntas: a.frases.map((x, j) => ({ key: `${a.key}_${j + 1}`, tipo: 'escala', label: x, opciones: ARMADURA_ESCALA })),
    })),
    { titulo: 'Tu prueba de 48 horas', sub: 'Opcional. Cuando veas tu resultado, apunta aquí la tuya.', preguntas: [
      { key: 'prueba_que', tipo: 'texto', opcional: true, label: 'Qué vas a hacer, en concreto' },
      { key: 'prueba_cuando', tipo: 'linea', opcional: true, label: 'Cuándo (día y hora)' },
    ] },
  ],
  calculados: [
    { key: 'armadura_principal', label: 'Armadura principal (calculada)' },
    { key: 'totales', label: 'Totales por armadura (calculados)' },
  ],
  calcula(r) {
    const dims = ARMADURAS.map((a) => ({ nombre: a.nombre, sub: a.cita, puntos: a.frases.reduce((s, _, j) => s + num(r[`${a.key}_${j + 1}`]), 0), max: 15 }))
    const top = Math.max(...dims.map((d) => d.puntos))
    const principales = ARMADURAS.filter((_, i) => dims[i].puntos === top)
    dims.forEach((d) => { d.alta = d.puntos === top })
    return {
      max: 15, titulo: principales.map((a) => `«${a.nombre}»`).join(' + '), etiqueta: principales.length > 1 ? 'Tus armaduras principales' : 'Tu armadura principal',
      texto: principales.length > 1 ? 'Hay empate: quédate con la que más te ha costado reconocer.' : '', dims,
      bloques: principales.flatMap((a) => [
        { titulo: `Si tu armadura es «${a.nombre}»`, parrafos: [a.sirvio, a.cuesta] },
        { titulo: 'Pregúntate', parrafos: [a.pregunta] },
        { titulo: 'Prueba de 48 horas', cita: a.prueba },
      ]).concat([{ titulo: 'Antes de cerrar', parrafos: ['Una armadura no se quita de golpe. Se revisa pieza a pieza, y acabas de mirar la primera.', 'Puede que hayas visto que no la llevas solo en el trabajo, sino también en cómo te relacionas, en cómo decides y en lo que aplazas. Es lo normal, porque casi siempre van juntas.'] }]),
      crm: { armadura_principal: principales.map((a) => a.nombre).join(' + ') + ` (${top}/15)`, totales: dims.map((d) => `${d.nombre} ${d.puntos}/15`).join(' · ') },
      resumen: `${principales.map((a) => a.nombre).join(' + ')} (${top}/15)`,
    }
  },
}

// ── Lo que decidiste una vez ──────────────────────────────────────────────────
const VIGENCIA = ESCALA(['No la tomaría', 'Probablemente no', 'Probablemente sí', 'Sin dudarlo'])
const COSTE = ESCALA(['Casi nada', 'Poco', 'Bastante', 'Mucho'])
const VEREDICTOS = {
  'RENUÉVALA': 'Sigue siendo tuya y no te pesa. Ponle igualmente fecha de revisión: una buena decisión sin revisar vuelve a ser heredada enseguida.',
  'RENEGÓCIALA': 'La más común, y la que casi nadie ve sola. La decisión sigue siendo buena; lo que ha dejado de funcionar son las condiciones. Cambia el cómo, el cuánto o el con quién.',
  'REVÍSALA': 'Hoy no la volverías a tomar, pero tampoco te cuesta. Por eso sigue ahí: no duele lo suficiente. Son las que más silenciosamente ocupan el sitio de otra cosa.',
  'CADUCADA': 'No la volverías a elegir y encima te cuesta cara. No significa romperla mañana: significa que dejaste de decidirla y sigue cobrándote.',
}
const veredicto = (v, c) => (v >= 3 ? (c <= 2 ? 'RENUÉVALA' : 'RENEGÓCIALA') : (c <= 2 ? 'REVÍSALA' : 'CADUCADA'))

const decidisteUnaVez = {
  slug: 'cuaderno-lo-que-decidiste-una-vez',
  form: 'cuaderno-decidiste',
  titulo: 'Lo que decidiste una vez',
  intro: 'Tres decisiones que tomaste en su día y que siguen operando hoy. No hace falta que sean dramáticas: basta con que sigan en pie. Decisiones concretas, no etapas de tu vida. Para encontrarlas: ¿qué haces cada semana que no decidiste hacer esta semana? ¿De quién te ocupas sin que nadie te lo asignara nunca? ¿Qué sí diste una vez y sigue vigente sin haberlo renovado? ¿Qué asumiste «mientras tanto» y sigue aquí?',
  secciones: [1, 2, 3].map((n) => ({
    titulo: `Decisión ${n}`, preguntas: [
      { key: `decision_${n}`, tipo: 'linea', label: 'La decisión' },
      { key: `desde_${n}`, tipo: 'linea', opcional: true, label: 'Desde (año o época)' },
      { key: `porque_${n}`, tipo: 'texto', opcional: true, label: 'Por qué la tomé entonces' },
      { key: `vigencia_${n}`, tipo: 'escala', label: 'Vigencia · Si la tomaras hoy por primera vez, ¿la tomarías?', opciones: VIGENCIA },
      { key: `coste_${n}`, tipo: 'escala', label: 'Coste · Lo que te cuesta sostenerla hoy: tiempo, energía, cosas que no haces', opciones: COSTE },
    ],
  })).concat([{ titulo: 'La pregunta incómoda', preguntas: [
    { key: 'reelegidas', tipo: 'opcion', label: 'De esas tres, ¿cuántas has vuelto a elegir conscientemente desde el día que las tomaste? No cuántas siguen pareciéndote bien: cuántas has vuelto a decidir de verdad, sabiendo que podías decir que no.', opciones: ['0', '1', '2', '3'] },
    { key: 'movimiento', tipo: 'texto', opcional: true, label: 'El primer movimiento: algo pequeño y reversible que vas a hacer esta semana con la que más pesa', ayuda: 'Una conversación, un mes de prueba, soltar una parte pequeña, preguntar qué pasaría.' },
  ] }]),
  calculados: [
    { key: 'veredictos', label: 'Veredictos (calculados)' },
    { key: 'siguen_tuyas', label: 'Siguen siendo tuyas (calculado)' },
  ],
  calcula(r) {
    const ds = [1, 2, 3].map((n) => {
      const v = num(r[`vigencia_${n}`]), c = num(r[`coste_${n}`])
      return { n, nombre: String(r[`decision_${n}`] || `Decisión ${n}`), v, c, ver: veredicto(v, c) }
    })
    const tuyas = ds.filter((d) => d.ver === 'RENUÉVALA').length
    const caducadas = ds.filter((d) => d.ver === 'CADUCADA').sort((a, b) => b.c - a.c)
    const vistos = [...new Set(ds.map((d) => d.ver))]
    const avisos = []
    if (tuyas === 3) avisos.push('Las tres salen RENUÉVALA: puede que hayas elegido las cómodas. Prueba a cambiar una por otra que te cueste más mirar.')
    if (ds.some((d) => d.ver === 'REVÍSALA' || d.ver === 'CADUCADA')) avisos.push('Si caen en REVÍSALA o CADUCADA, no tienes la vida mal montada — llevas mucho sin abrir esta carpeta.')
    if (['0', '1'].includes(String(r.reelegidas))) avisos.push('Para casi todo el mundo el número de las que has vuelto a elegir es cero o uno. No es dejadez: es que nadie nos enseñó que una decisión se puede volver a tomar sin haberla roto antes.')
    return {
      titulo: `De las tres, siguen siendo tuyas: ${tuyas}`, etiqueta: 'Tus tres veredictos', texto: 'Las que hoy volverías a elegir y además no te pesan.',
      lista: ds.map((d) => ({ nombre: d.nombre, valor: d.ver, detalle: `Vigencia ${d.v}/4 · Coste ${d.c}/4` })),
      bloques: [
        ...vistos.map((v) => ({ titulo: v, parrafos: [VEREDICTOS[v]] })),
        caducadas.length ? { titulo: 'La que más pesa', parrafos: [`«${caducadas[0].nombre}». Escribe lo que crees que pasaría si la cambias — lo práctico, lo económico y lo que dirían los demás — y pregúntate: ¿eso lo sé o lo supongo? Casi todas las consecuencias que nos mantienen dentro de una decisión no han ocurrido nunca. Solo las hemos imaginado con mucho detalle.`] } : null,
        { titulo: 'La fecha de caducidad', parrafos: ['Ponle día a cada una, en el calendario, como si fuera una reunión: seis meses para las que te pesan algo, un año para las que no. Ese día, tres preguntas: ¿la tomaría hoy por primera vez? ¿Me cuesta más o menos que la última vez que la miré? ¿Sigue siendo mía, o hay alguien más decidiéndola por mí?'] },
        avisos.length ? { titulo: 'Para leer con calma', parrafos: avisos } : null,
      ].filter(Boolean),
      crm: { veredictos: ds.map((d) => `${d.nombre}: ${d.ver} (V${d.v}/C${d.c})`).join(' · '), siguen_tuyas: `${tuyas} de 3` },
      resumen: `${tuyas} de 3 siguen siendo tuyas${caducadas.length ? ` · ${caducadas.length} caducada${caducadas.length > 1 ? 's' : ''}` : ''}`,
    }
  },
}

// ── Lo que hay debajo de tu agenda sin cumplir ────────────────────────────────
const agenda = {
  slug: 'cuaderno-lo-que-hay-debajo-de-tu-agenda',
  form: 'cuaderno-agenda',
  titulo: 'Lo que hay debajo de tu agenda sin cumplir',
  intro: 'Cinco pasos para llegar a la causa real. Tardarás unos quince minutos. Hazlo con una semana concreta delante, no en abstracto.',
  secciones: [
    { titulo: '01 · Empieza por el hecho, no por el juicio', sub: 'Elige la última tarea que no hiciste. No la más importante: la última. Lo que hiciste en su lugar también cuenta. Nadie deja un hueco vacío.', preguntas: [
      { key: 'tarea', tipo: 'linea', label: 'La tarea que no hice (y qué día)' },
      { key: 'en_su_lugar', tipo: 'texto', label: 'Qué hice en su lugar' },
      { key: 'justificacion', tipo: 'texto', opcional: true, label: 'Qué me dije para justificarlo', ayuda: 'Si aparece una excusa, escríbela igual. En el paso 3 miramos si se sostiene.' },
    ] },
    { titulo: '02 · Busca el patrón', sub: 'Una tarea sin hacer es un día raro. Tres del mismo tipo son una dirección.', preguntas: [
      { key: 'caida_1', tipo: 'linea', label: 'La primera de las tres últimas que se cayeron' },
      { key: 'caida_2', tipo: 'linea', opcional: true, label: 'La segunda' },
      { key: 'caida_3', tipo: 'linea', opcional: true, label: 'La tercera' },
      { key: 'en_comun', tipo: 'opcion', label: 'Qué tienen en común', opciones: ['Exponerme', 'Decidir', 'Hablar con alguien', 'Pedir algo', 'Cerrar algo', 'Que eran solo para mí', 'Otra cosa'] },
    ] },
    { titulo: '03 · Qué te ahorras no haciéndolo', sub: 'Cuando algo se repite durante meses, normalmente es porque estás ganando algo al no hacerlo. Contesta rápido, sin buscar la respuesta correcta.', preguntas: [
      { key: 'me_ahorro', tipo: 'texto', label: 'Si no lo hago, me ahorro…' },
      { key: 'me_cuesta', tipo: 'texto', label: 'Y eso, ¿qué me está costando?' },
    ] },
    { titulo: '04 · Comprueba de quién es esa tarea', preguntas: [
      { key: 'quien', tipo: 'opcion', label: '¿Quién la puso ahí?', opciones: ['Es mía', 'Es prestada'] },
      { key: 'si_nunca', tipo: 'texto', label: 'Si no la hago nunca, ¿qué pasa de verdad?' },
      { key: 'lo_se', tipo: 'opcion', label: 'Relee lo que acabas de escribir. ¿Lo sabes o lo estás suponiendo?', opciones: ['Lo sé: ya ha pasado alguna vez', 'Lo supongo'] },
    ] },
    { titulo: '05 · Diseña un día que se pueda cumplir', sub: 'Un imprescindible al día. El tiempo real que necesita. Una franja en la que no te encuentre nadie. Y algo que dejas fuera a propósito.', preguntas: [
      { key: 'imprescindible', tipo: 'linea', label: 'El imprescindible de mañana' },
      { key: 'tiempo', tipo: 'linea', opcional: true, label: 'Tiempo real que necesita' },
      { key: 'franja', tipo: 'linea', opcional: true, label: 'Franja protegida' },
      { key: 'dejo_fuera', tipo: 'linea', opcional: true, label: 'Qué dejo fuera a propósito' },
      { key: 'como_sabre', tipo: 'linea', opcional: true, label: 'Cómo sabré mañana por la noche que lo he cumplido' },
    ] },
  ],
  calculados: [{ key: 'lectura', label: 'Lectura (calculada)' }],
  calcula(r) {
    const prestada = r.quien === 'Es prestada', supone = r.lo_se === 'Lo supongo'
    const paras = []
    if (r.en_comun === 'Que eran solo para mí') paras.push('Lo que tienen en común es que eran solo para ti. Las tareas que solo te afectan a ti son las primeras que se caen. Casi siempre.')
    else if (r.en_comun && r.en_comun !== 'Otra cosa') paras.push(`Lo que tienen en común: ${String(r.en_comun).toLowerCase()}. Tres del mismo tipo ya no son un día raro: son una dirección.`)
    paras.push('Lo que te ahorras no haciéndolo es un beneficio oculto. No es pereza ni falta de carácter: no hacerlo te protege de algo, y esa protección pesa más que la tarea. Mientras el beneficio siga ahí, ninguna agenda nueva lo va a arreglar.')
    if (prestada) paras.push('Has marcado que la tarea es prestada: no está bloqueada, está prestada. Llegó a tu agenda porque alguien la puso ahí, o porque hace tiempo decidiste que era lo que había que hacer y nunca volviste a revisarlo.')
    if (supone) paras.push('Y lo que crees que pasaría si no la haces, lo supones. Casi todas las consecuencias que nos frenan no han ocurrido nunca. Solo las hemos imaginado con mucho detalle.')
    return {
      titulo: r.imprescindible ? `Tu imprescindible de mañana: ${r.imprescindible}` : 'Tu lectura', etiqueta: 'Lo que hay debajo', texto: 'Un día cumplido cambia más que una semana planificada.',
      lista: [
        r.me_ahorro && { nombre: 'Si no lo hago, me ahorro', valor: String(r.me_ahorro) },
        r.me_cuesta && { nombre: 'Y me está costando', valor: String(r.me_cuesta) },
        r.quien && { nombre: 'De quién es la tarea', valor: String(r.quien) },
      ].filter(Boolean),
      bloques: [
        { titulo: 'Lo que se ve en tus respuestas', parrafos: paras },
        { titulo: 'Lo que puedes hacer sola y lo que casi nunca se ve', parrafos: ['Los pasos 1, 2 y 5 son tuyos. Repítelos cada domingo y verás el patrón antes de que vuelva a repetirse.', 'El 3 y el 4 son otra cosa. Lo que te ahorras evitando algo y lo que arrastras sin haberlo elegido son justo las dos cosas que no se miran bien desde dentro. No es falta de honestidad: es que nadie se ve la nuca. Ahí es donde trabajo yo.'] },
      ],
      crm: { lectura: [r.en_comun && `En común: ${r.en_comun}`, r.quien, r.lo_se].filter(Boolean).join(' · ') },
      resumen: [r.en_comun, r.quien, supone ? 'lo supone' : r.lo_se ? 'lo sabe' : ''].filter(Boolean).join(' · ') || 'Cuaderno rellenado',
    }
  },
}

// ── Las 7 preguntas que llevas años sin hacerte ───────────────────────────────
const SIETE = [
  ['p1', '¿Qué dirías si te dieras 10 segundos antes de contestar «qué tal» — y no tuvieras que quedar bien o no defraudar a nadie?', 'No la respuesta correcta. La que aparece cuando nadie está esperando una respuesta concreta.'],
  ['p2', 'Si tuvieras que contestar a «qué tal» con una sola palabra que no fuera «bien», ¿cuál sería?', 'La palabra que sale primero es la que normalmente esquivas. No la edites. No la suavices.'],
  ['p3', '¿Qué cosas dejaste de hacer en algún momento sin darte cuenta de que las dejabas?', 'No las que decidiste dejar. Las que se fueron yendo.'],
  ['p4', '¿Qué sensación vuelve sola cuando no estás haciendo nada?', 'En el coche parado en un semáforo. En la ducha. Esa sensación que aparece sin que tú la invoques.'],
  ['p5', '¿Qué pequeño gesto reciente de alguien hacia ti se te ha quedado?', 'No el más bonito ni el más grande. El que sigue ahí cuando piensas en él.'],
  ['p6', '¿Cuándo del día te sientes más cerca de ti?', 'Cinco minutos sirven. Caminando sola sirve. En el coche antes de entrar en casa también.'],
  ['p7', 'Si nada cambia en los próximos 5 años, ¿cómo te sentirías?', 'Sin filtro. Sin pensar en lo que «deberías» sentir. Solo la primera respuesta que aparece.'],
]
const siete = {
  slug: 'cuaderno-las-7-preguntas',
  form: 'cuaderno-7-preguntas',
  titulo: 'Las 7 preguntas que llevas años sin hacerte',
  intro: 'Siete preguntas que normalmente nadie te hace. No tienes que responderlas todas ni responder bien: la que más te cuesta es la que más está pidiendo atención. Diez minutos. Esto es para ti.',
  secciones: [
    { titulo: 'Las 7 preguntas', preguntas: SIETE.map(([key, label, ayuda], i) => ({ key, tipo: i === 1 ? 'linea' : 'texto', opcional: true, label: `${i + 1}. ${label}`, ayuda })) },
    { titulo: 'Para cerrar', preguntas: [
      { key: 'removido', tipo: 'opcion', label: '¿Qué respuesta te ha removido más que las otras?', opciones: SIETE.map((_, i) => `La ${i + 1}`) },
      { key: 'esquivada', tipo: 'opcion', opcional: true, label: '¿Y cuál te ha costado más, o has esquivado?', opciones: SIETE.map((_, i) => `La ${i + 1}`).concat(['Ninguna']) },
    ] },
  ],
  calculados: [{ key: 'contestadas', label: 'Preguntas contestadas (calculado)' }],
  calcula(r) {
    const hechas = SIETE.filter(([k]) => String(r[k] || '').trim()).length
    const n = Number(String(r.removido || '').replace(/\D/g, '')) || 0
    const e = Number(String(r.esquivada || '').replace(/\D/g, '')) || 0
    const frase = n ? SIETE[n - 1] : null
    return {
      titulo: frase ? `Por dónde empezar: la pregunta ${n}` : 'Tus 7 preguntas', etiqueta: `Has contestado ${hechas} de 7`,
      texto: 'Si has llegado hasta aquí, ya has hecho algo que la mayoría de personas no hace nunca: pararte a contestarte a ti misma con palabras propias.',
      lista: frase ? [{ nombre: frase[1], valor: String(r[frase[0]] || '(sin contestar)') }] : [],
      bloques: [
        { titulo: 'Tres cosas que pueden pasar ahora', parrafos: [
          'Algunas respuestas te han salido fácil. Esas son las áreas donde sigues conectada contigo.',
          `Otras te han costado más, o las has esquivado${e ? ` (has marcado la ${e})` : ''}. Esas son las áreas donde llevas tiempo sin mirar. La incomodidad de la pregunta es proporcional a la información que tiene para ti.`,
          `Hay una respuesta que te ha removido más que las otras${n ? `: la ${n}` : ''}. Esa es por dónde empezar a hablar contigo.`,
        ] },
        { titulo: 'No tienes que hacer nada con esto ahora', parrafos: ['A veces solo nombrar lo que está pasando ya es suficiente para que algo se mueva.'] },
      ],
      crm: { contestadas: `${hechas} de 7` },
      resumen: `${hechas}/7 contestadas${n ? ` · le removió la ${n}` : ''}`,
    }
  },
}

export function num(v) { const n = parseInt(String(v ?? ''), 10); return Number.isFinite(n) ? n : 0 }

export const CUADERNOS = [decidisteUnaVez, agenda, siete, decidir, armadura, conversacion]
export const cuadernoDe = (slug) => CUADERNOS.find((c) => c.slug === slug) || null
export const preguntasDe = (c) => c.secciones.flatMap((s) => s.preguntas)

// Valor numérico de una escala («3 · A veces» → 3).
export const valorEscala = (v) => num(v)

// Los campos del formulario en el CRM (helm_forms.fields): las preguntas y lo calculado.
export const camposCrm = (c) => [
  ...preguntasDe(c).map((q) => ({
    key: q.key, label: q.label, required: !q.opcional,
    type: q.tipo === 'texto' ? 'textarea' : q.tipo === 'linea' ? 'text' : 'select',
    ...(q.opciones ? { options: q.opciones } : {}),
  })),
  ...c.calculados.map((x) => ({ key: x.key, label: x.label, type: 'text', required: false })),
]
