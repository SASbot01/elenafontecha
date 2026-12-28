// Contenido de la landing VSL de Elena Fontecha.
//
// Todo sale de material suyo: su método (el Método CENTRO, la
// pregunta central, la integración vida + liderazgo), su web elenafontecha.com
// (trayectoria y credenciales), su Instagram @elenafontechaoficial (la
// primera conversación gratis) y su bio de marca. Sin testimonios: aún no hay
// permiso para usar nombres ni frases de clientes.
//
// Palabras que su marca prohíbe y que aquí NO aparecen: transformación,
// empoderamiento, potencial, reinvención, mejor versión, despertar, difuso,
// «por inercia», «ha dejado de elegir», «herramientas» como etiqueta.

// ── Para rellenar ────────────────────────────────────────────────────────
// El vídeo: la VSL alojada en la web (public/video), la misma del embudo.
// VIDEO_EMBED (YouTube/Vimeo con /embed/…) solo se usa si VIDEO_SRC está vacío.
export const VIDEO_SRC = '/video/vsl-elena.mp4'
export const VIDEO_POSTER = '/video/vsl-elena-poster.jpg'
export const VIDEO_MINUTOS = 9
export const VIDEO_EMBED = ''
// Su Calendly de primera conversación (el de su web). Se abre con nombre y
// correo ya rellenos.
export const CALENDLY = 'https://calendly.com/elena-fontecha/quieres-informacion'
export const WHATSAPP = 'https://wa.me/34608665343'
// Comunidad de Elena en Skool: «Las Seis Estaciones».
export const SKOOL = 'https://www.skool.com/las-seis-estaciones-9783'
// Adonde lleva la landing de la formación gratis al enviar el formulario.
export const SKOOL_ABOUT = 'https://www.skool.com/las-seis-estaciones-9783/about'
// Endpoint de formularios de HELM: guarda el lead en el CRM de Elena.
export const API_FORMULARIOS = 'https://helm.s4sf.net/api/formularios'
// ───────────────────────────────────────────────────────────────────────────

export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/elenafontechaoficial/' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/elenafontecha-coach-mentora-senioradvisor-juridico-ocio-inmobiliario/' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@elenafontechaoficial' },
  { nombre: 'elenafontecha.com', url: 'https://elenafontecha.com' },
]
export const PRIVACIDAD = '/legales/politica-privacidad/'

export const PREGUNTA_GANCHO = '¿Sigo queriendo la vida que estoy construyendo con mi manera de vivir y de actuar?'

// Las preguntas del autodiagnóstico (con sus ramas) viven en ./diagnostico.js.

export const PARA_TI = [
  'Tienes una trayectoria consolidada y responsabilidades de liderazgo.',
  'Te van bien las cosas y, aun así, quieres revisar qué significa el éxito para ti en esta etapa.',
  'Cada decisión tiene sentido por separado, pero el conjunto ya no responde del todo a tus prioridades.',
  'Quieres mirar a la vez tu vida y tu manera de dirigir, sin separar una de otra.',
]

export const NO_ES_PARA_TI = [
  'Buscas que alguien confirme una decisión que ya has tomado.',
  'Esperas que «arreglen» a tu equipo sin revisar tu parte.',
  'Quieres resultados sin implicarte en el proceso.',
]

// El Método CENTRO de Elena: seis pasos en ciclo alrededor de la persona,
// cada uno con su plano personal y su plano de liderazgo. Antes se llamaban
// «las seis estaciones»; la comunidad de Skool conserva ese nombre.
export const METODO = 'Método CENTRO'
export const CENTRO = [
  {
    letra: 'C',
    nombre: 'Conocerse',
    vida: 'Comprender quién soy hoy y desde dónde actúo. Reconocer capacidades, necesidades y contradicciones; distinguir hechos de interpretaciones.',
    pregunta: '¿Qué necesito reconocer de mí y de mi situación, aunque resulte incómodo?',
    liderazgo: 'Autoconocimiento y manera de dirigir',
    liderazgoTxt: 'Observar cómo tus fortalezas, miedos y necesidades aparecen al escuchar, delegar, exigir o afrontar desacuerdos. Contrastar lo que pretendes con lo que otras personas experimentan.',
  },
  {
    letra: 'E',
    nombre: 'Elegir tu rumbo',
    vida: 'Dar sentido a la dirección deseada y definir qué significa el éxito en esta etapa: qué conservar, recuperar, ampliar, explorar, reducir o dejar.',
    pregunta: '¿Qué quiero realmente y para qué es importante en mi vida?',
    liderazgo: 'Dirección personal y contribución profesional',
    liderazgoTxt: 'Precisar qué quieres aportar, qué resultados consideras valiosos y qué clase de líder quieres ser. Examinar las tensiones entre tus prioridades y las de la organización.',
  },
  {
    letra: 'N',
    nombre: 'Nombrar tus sistemas',
    vida: 'Explorar los sistemas de los que formo parte, mis papeles, los compromisos que asumo y las expectativas que intervienen.',
    pregunta: '¿Cómo quiero estar en mis relaciones y qué necesito revisar, pedir o acordar?',
    liderazgo: 'Pertenencia y responsabilidad',
    liderazgoTxt: 'Revisar tu papel, tu autoridad, tu influencia y tus compromisos. Reconocer las necesidades de otros y las condiciones que facilitan o dificultan la colaboración.',
  },
  {
    letra: 'T',
    nombre: 'Trazar tu plan',
    vida: 'Conectar lo que quiero con prioridades, metas, recursos y circunstancias. Examinar alternativas, costes y efectos sobre las demás áreas.',
    pregunta: '¿Cómo puede tener lugar lo que quiero sin perder de vista el conjunto de mi vida?',
    liderazgo: 'Plan de vida y prioridades profesionales',
    liderazgoTxt: 'Relacionar las metas profesionales con el tiempo, la energía y los recursos disponibles. Considerar lo que tus prioridades, plazos y compromisos suponen para el equipo.',
  },
  {
    letra: 'R',
    nombre: 'Resolver y actuar',
    vida: 'Preparar decisiones, conversaciones, pruebas y hábitos que permitan avanzar y aprender.',
    pregunta: '¿Qué movimiento concreto tiene sentido ahora y qué necesito para hacerlo posible?',
    liderazgo: 'Acción personal y prácticas de liderazgo',
    liderazgoTxt: 'Traducir la reflexión en conversaciones, acuerdos, delegación y cambios observables. Distinguir qué puedes hacer tú, qué requiere negociación y qué exige una actuación colectiva.',
  },
  {
    letra: 'O',
    nombre: 'Observar y ajustar',
    vida: 'Valorar resultados, costes y aprendizajes; comprobar si las metas siguen teniendo sentido y ajustar el rumbo.',
    pregunta: '¿Sigo queriendo esto y qué necesito mantener, cambiar o dejar?',
    liderazgo: 'Revisión personal y efectos colectivos',
    liderazgoTxt: 'Valorar qué resultados se logran, cómo se producen y qué efectos tienen sobre las personas. Incorporar la mirada de otros y revisar las prácticas que se han vuelto automáticas.',
  },
]

export const DIMENSIONES = ['Física', 'Mental', 'Emocional', 'Espiritual']

export const CIFRAS = [
  { n: '+25', t: 'años de trayectoria directiva y en consejos' },
  { n: '60', t: 'personas en los equipos que formó y dirigió' },
  { n: '3', t: 'grandes compañías: PortAventura, Servihabitat y Haya Real Estate' },
]

export const CREDENCIALES = [
  ['IESE', 'Programa de Dirección General (PDG) · Trained Mentor'],
  ['IESE · Spencer Stuart', 'Mujeres en Consejos · Programa de consejeros'],
  ['Leadership Circle Profile®', 'Practitioner certificada'],
  ['Universidad Francisco de Vitoria', 'Coach dialógico'],
  ['CEU San Pablo', 'Licenciada en Derecho'],
]

export const TRAYECTORIA = ['PortAventura', 'Servihabitat', 'Haya Real Estate', 'Elara Asociados', 'Fundación Mare Terra']

// Qué se lleva quien hace el autodiagnóstico. No son pasos: van sin numerar (Alex, 28-dic-2026).
export const TE_LLEVAS = [
  ['Ves dónde está el atasco', 'Unas preguntas que se adaptan a ti o a tu empresa, y tu lectura al terminar. Sin respuestas correctas.'],
  ['Elena lee lo que respondes', 'Ella misma, antes de hablar contigo. Ni un algoritmo ni un equipo.'],
  ['Sabes qué mover primero', 'Una primera conversación gratuita, para decidir por dónde avanzar en las próximas semanas.'],
]

export const FAQ = [
  ['¿Tengo que estar en crisis para hacerlo?', 'No. El Método CENTRO no presupone insatisfacción ni crisis. Sirve tanto para confirmar lo que quieres conservar como para abrir cambios pequeños o profundos.'],
  ['¿Es terapia?', 'No. Es un acompañamiento de desarrollo personal y liderazgo, orientado a decisiones, conversaciones y acciones concretas en tu vida y en tu trabajo.'],
  ['¿Qué pasa con mis respuestas?', 'Las lee Elena personalmente para preparar la conversación contigo. No se comparten con terceros.'],
  ['¿Cuánto cuesta la primera conversación?', 'Nada. Es gratuita y sin compromiso: sirve para entender tu momento y ver si tiene sentido trabajar juntas o juntos.'],
  ['¿Trabajas también con equipos y empresas?', 'Sí: con equipos de dirección y con empresas que quieren desarrollar su talento directivo, incluida la evaluación de liderazgo con el Leadership Circle Profile®.'],
]
