# Elena Fontecha · web con VSL y autodiagnóstico

Dos webs en el mismo dominio:

- **`/`, la web larga:** explica el Método CENTRO con detalle (para quien quiere saber más antes de decidir; va en la bio de Instagram). Es la web tal como estaba el 24-nov, antes de recortarla a embudo, con la VSL alojada y el teléfono obligatorio. Código en `src/larga/` (página, textos, autodiagnóstico y estilos propios; las preguntas son las de `src/elena/diagnostico.js`, que es la fuente única). Sus leads entran con origen «Web larga».
- **`/metodocentro/`, el embudo corto:** el que se entrega con los anuncios, los imanes y YouTube. Se describe a continuación.

El embudo corto (`/metodocentro/`) tiene un solo camino:

1. **Landing:** titular, el vídeo (una única VSL) y **un botón**, «Hacer el autodiagnóstico», repetido debajo de cada bloque.
2. **Autodiagnóstico:** a pantalla completa, una afirmación por pantalla (dirección propia: `/metodocentro/#autodiagnostico`). Es **su lead magnet, «¿Quién decide realmente cómo vives?»**, hecho formulario: doce afirmaciones en cuatro dimensiones (tu tiempo, tus decisiones, tu voz, tu dirección), cada una del 1 al 5. Capta el lead.
3. **Tras el formulario**, en la misma pantalla, **su resultado**: el total sobre 60, lo que dice de quien responde el tramo en el que cae, los cuatro subtotales y el aviso de que **el equipo de Elena contacta en menos de 24 horas**. Sin más botones: el siguiente paso es ese contacto.

### Reglas del embudo

No romperlas al añadir cosas:

- **Lo primero que se ve tiene que bastar para convertir.** Titular, vídeo y botón caben sin hacer scroll, en móvil y en escritorio. Lo de debajo solo resuelve dudas.
- **Un único botón.** Nada de «ver vídeo» + «hacer el autodiagnóstico»: el vídeo ya está delante. Tras el formulario, como mucho una acción: abrir el lead magnet.
- **Sin menú en la cabecera y sin enlaces en el pie.** Nada que saque a la persona del camino: ni redes, ni web, ni secciones. La política de privacidad se enlaza donde la ley la pide, en la casilla de consentimiento del formulario.
- **Un solo vídeo.** El embudo no lleva más VSL en los pasos siguientes.

Agencia Silvestre AI · CRM en HELM.

## Arrancar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ (sitio estático)
```

Es una web estática (Vite + React): se despliega tal cual en Vercel, sin variables secretas.

## Qué se edita y dónde

| Quiero cambiar… | Archivo |
|---|---|
| Textos de la página, el botón (`CTA`), Calendly, Skool, **el vídeo** (`VIDEO_SRC`) | `src/elena/contenido.js` |
| **El autodiagnóstico del embudo**: afirmaciones, etiquetas del 1 al 5, tramos del resultado y textos (los del PDF de Elena) | `src/elena/decide.js` |
| Cómo se pinta ese autodiagnóstico y su resultado | `src/elena/Decide.jsx` |
| El plazo del aviso de contacto (`CONTACTO_HORAS`) | `src/elena/contenido.js` |
| En la formación gratis: el archivo que se entrega tras el formulario (`LEAD_MAGNET`) y un botón más por rama (`SIGUIENTE_PASO`; por defecto, ninguno) | `src/elena/contenido.js` |
| La franja «Trayectoria» y sus logos (`TRAYECTORIA`) | `src/elena/contenido.js` y `public/elena/logos/` |
| Preguntas, ramas y clasificación del autodiagnóstico con ramas (web larga y formación gratis) | `src/elena/diagnostico.js` |
| Estructura del embudo (`/metodocentro/`) | `src/ElenaValor.jsx` y `metodocentro/index.html` |
| La web larga (`/`): estructura, textos, autodiagnóstico y estilos | `src/larga/` e `index.html` |
| El Método CENTRO (letras, textos) y su rueda (hoy solo en la formación gratis) | `src/elena/contenido.js` (`CENTRO`) y `src/elena/Rueda.jsx` |
| Landing de la formación gratis (`/formacion-gratis/`, lleva a Skool al enviar) | `src/FormacionGratis.jsx` y `formacion-gratis/index.html` |
| El asistente con ramas, su lectura y la agenda (formación gratis) | `src/elena/Autodiagnostico.jsx` (textos de las lecturas en `diagnostico.js`) |
| Estilos (burdeos `#4F1828`, Montserrat) | `src/elena/elena.css` |
| Fotos | `public/elena/` |
| El vídeo y su póster | `public/video/` |
| Imagen al compartir y dominio | `public/og.jpg`, `VITE_SITE_URL` en `.env`, `public/robots.txt` y `public/sitemap.xml` |
| Las páginas legales | `legales/<página>/index.html` (texto) y `src/elena/legal.css` (maqueta) |
| Redirecciones de la web anterior | `vercel.json` |

**Marca de Elena:** burdeos `#4F1828`, Montserrat, fondo blanco y tono editorial anti-autoayuda.

**Palabras prohibidas**, que no deben aparecer nunca: transformación, empoderamiento, potencial, reinvención, mejor versión, despertar, difuso, «por inercia», «ha dejado de elegir» y «herramientas» como etiqueta. Tampoco se usan testimonios hasta tener su permiso.

La excepción es `src/elena/decide.js`: es el texto de su PDF, palabra por palabra, y lleva «difuso» en una etiqueta y varias formas en femenino. Es material suyo y no se corrige aquí; si ella lo cambia, se cambia.

## El dominio

La web se sirve en **elenafontecha.com**. El dominio va escrito en tres sitios, que tienen que ir a juego: `VITE_SITE_URL` en `.env` (vista previa al compartir y dirección canónica de las páginas legales), `public/robots.txt` y `public/sitemap.xml`.

## Las páginas legales

En las mismas rutas que tenía la web anterior de Elena, para que no se rompa ningún enlace:

- `/legales/politica-privacidad` — a la que lleva la casilla de consentimiento del formulario (`PRIVACIDAD` en `src/elena/contenido.js`).
- `/legales/aviso-legal`
- `/legales/politica-cookies`

Son HTML sin JavaScript (`legales/<página>/index.html`), con la maqueta de la marca (`src/elena/legal.css`). **El texto es el de la web anterior, tal cual: es texto legal de Elena y aquí no se redacta.** Si hay que cambiarlo, se cambia en esos archivos con el texto que ella dé. No llevan menú: su único enlace propio es el de volver al inicio. Y el pie de la landing sigue sin enlazarlas (regla del embudo).

## Redirecciones de la web anterior

Las páginas de la web anterior que ya no existen (`/como-trabajo`, `/mi-trayectoria`, `/testimonios` y `/contactame`) redirigen al inicio. Están en `vercel.json` y son **temporales** (307, `"permanent": false`): si alguna vuelve, se quita su línea y los buscadores no habrán dado el cambio por definitivo. Solo actúan en Vercel; en local (`npm run dev`) no se aplican.

## El lead magnet

El lead magnet de Elena, «¿Quién decide realmente cómo vives?» (PARAR), **es el formulario del embudo**: no se descarga, se responde en la web y el resultado sale al momento. Todo su texto está en `src/elena/decide.js`, copiado de su PDF (`EF-LM-decide-rellenable-2`):

- **Cuatro dimensiones**, tres afirmaciones cada una, del 1 al 5. Cada afirmación tiene sus propias etiquetas; la posición es la puntuación (la de «versiones de mí que tengo que guardar» ya viene dada la vuelta en el PDF).
- **El resultado:** cuatro subtotales sobre 15 y el total sobre 60, con los tres tramos del PDF (12–28, 29–44 y 45–60). La página señala además la dimensión con menos puntos (si empatan varias, todas; si las cuatro salen igual, ninguna).
- **«¿Y ahora?»:** los tres primeros párrafos del PDF y la nota final («no es un test validado ni un diagnóstico»). El PDF sigue con «Mándame tu resultado» (un correo) y «¿Hablamos?» (su Calendly y su WhatsApp): aquí no van, porque el resultado ya le llega con el formulario y el embudo tiene un solo siguiente paso.

El PDF no está en la web para descargar.

## Los logos de la franja «Trayectoria»

Cada logo está en `public/elena/logos/` en negro sobre transparente y se usa como máscara: el color (el burdeos de la marca) lo pone el CSS (`.ef-franja__logo`), así todos se ven como un conjunto. Salen de la web oficial de cada casa (PortAventura World, Servihabitat, Mare Terra Fundació Mediterrània) y, el de Haya Real Estate, de la copia archivada de su web corporativa (la marca se integró en Intrum). Elara Asociados va en texto: no tiene logo público. Para añadir uno: archivo de un solo color con fondo transparente y una línea en `TRAYECTORIA` con su proporción (`ancho`, `alto`) y la altura a la que se pinta (`px`).

## El vídeo

Va alojado en la propia web: `public/video/vsl-elena.mp4` (720p, unos 46 MB) con su póster `vsl-elena-poster.jpg`. Se reproduce con los controles del navegador, sin enlaces de salida ni vídeos recomendados.

Para cambiarlo, comprime el nuevo y sustituye los dos archivos (GitHub no admite archivos de más de 100 MB y avisa a partir de 50):

```bash
ffmpeg -i original.mp4 -vf scale=1280:720 -c:v libx264 -preset slow -crf 26 -g 60 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart public/video/vsl-elena.mp4
ffmpeg -ss 2 -i original.mp4 -frames:v 1 -vf scale=1280:720 -q:v 7 public/video/vsl-elena-poster.jpg
```

Si el tráfico crece, conviene pasarlo a un alojamiento de vídeo (Wistia, donde ya están las clases gratuitas): se deja `VIDEO_SRC` vacío y se pega su dirección `/embed/…` en `VIDEO_EMBED`.

## Cómo llega el lead al CRM

Cada autodiagnóstico envía un `POST` a `https://helm.s4sf.net/api/formularios` con `{ slug: 'elenafontecha', form, nombre, email, telefono, empresa?, respuestas, meta }`:

| De dónde | `form` | Embudo / etapa en HELM |
|---|---|---|
| Embudo (`/metodocentro/`): «¿Quién decide realmente cómo vives?» | `decide` | Funnel 1 / Lead · persona |
| Web larga y formación gratis, rama «Para mí» | `valor` | Funnel 1 / Lead · persona |
| Web larga y formación gratis, rama «Para mi equipo o mi empresa» | `valor-empresa` | Funnel 1 / Lead · empresa |

Los leads de `decide` llegan con sus doce respuestas («3 · A veces»), los cuatro subtotales, el total, el resultado y la dimensión con menos puntos.

Nombre, correo y **teléfono** son obligatorios (el teléfono, con al menos 9 dígitos, se escriba como se escriba): el equipo de Elena llama a quien envía el formulario.

Etapas de «Funnel 1»: Lead · persona · Lead · empresa → En nutrición → Conversación reservada → Propuesta → Cliente / Descartado.

En el autodiagnóstico con ramas, cada lead llega con su **perfil** calculado:

- **Personas:** Rodri, Laura en momento silencioso o de impacto, o alta dirección.
- **Empresas:** su perfil de empresa.

Además llega la estación de entrada (personas) o la recomendación (empresas), y marcas como «energía al límite».

El envío va como `text/plain` a propósito. Así es una petición simple y no dispara la comprobación CORS previa, que el servidor de HELM no contesta para dominios de fuera. La API lo lee como JSON igualmente.

### Regla: preguntas y CRM van juntos

La API **descarta cualquier respuesta cuya clave no esté declarada** en el formulario de HELM, y **rechaza el envío entero (404) si el formulario no existe**. Si cambias una clave o una opción en `diagnostico.js` o en `decide.js`:

1. `npm run formularios`. Regenera `helm/helm_formulario_valor_elenafontecha.sql` desde `diagnostico.js` y `decide.js`.
2. Aplícalo en HELM: con `node scripts/gen-form-valor-elena.mjs --json` y el runner de supabase del minipc, o pidiéndoselo a Alex.

Los tres formularios (`decide`, `valor` y `valor-empresa`) **ya están creados en producción** con las preguntas actuales; `decide`, desde el 5-dic-2026.

## Pendiente

- **El vídeo** sigue diciendo que el camino de los equipos y las empresas es un cuestionario y una conversación; el embudo ya no tiene esa rama (sí la web larga).
- Medición: no hay píxel. Al ponerlo, los eventos van en la carga (vista), el envío del autodiagnóstico (lead) y la reserva en Calendly (`calendly.event_scheduled`, que ya se escucha en `Autodiagnostico.jsx`).

## Autodiagnósticos de los PDF (ManyChat)

Cada PDF de Elena es un autodiagnóstico con su dirección: `/metodocentro1` … `/metodocentro12`
(la landing) y `/metodocentro1#autodiagnostico` (directo a las preguntas). Lista, orden y
palabra clave en `src/elena/autodiagnosticos.js`. El número es la dirección publicada: no se
reordena; uno nuevo va al final. Sus formularios de HELM salen de `npm run formularios:pdf`.
