#!/usr/bin/env node
// Genera los formularios de helm_forms de la web de Elena Fontecha a partir
// de las mismas fuentes que pintan las páginas, para que web y CRM no se
// separen nunca:
//   · src/elena/diagnostico.js → «valor» y «valor-empresa», el autodiagnóstico
//     con ramas (web larga y formación gratis).
//   · src/elena/decide.js      → «decide», el del embudo (/metodocentro/): su
//     lead magnet «¿Quién decide realmente cómo vives?».
//
//   node scripts/gen-form-valor-elena.mjs          escribe la migración
//   node scripts/gen-form-valor-elena.mjs --json   imprime los formularios en
//                                                  JSON (para aplicarlos en vivo)
//
// Un formulario por rama, como hizo Silvestre: el visor de respuestas pinta
// todos los campos del formulario, y así cada lead enseña solo lo suyo y el
// panel cuenta por separado personas y empresas. El del embudo va aparte por
// lo mismo: sus leads enseñan las doce respuestas, los subtotales y el total.

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { PUERTA, RAMAS, CALCULADOS, valorDe } from '../src/elena/diagnostico.js'
import { DECIDE, PREGUNTAS, CALCULADOS_DECIDE, comoTexto } from '../src/elena/decide.js'

const CLIENT_ID = '1b17a1dc-e34a-4aaf-b55e-892e970550bc'
const SALIDA = fileURLToPath(new URL('../helm/helm_formulario_valor_elenafontecha.sql', import.meta.url))

// El embudo de la web: un pipeline propio en el CRM de Elena. Las dos ramas
// entran en él, cada una por su etapa de entrada, y luego siguen juntas.
const FUNNEL = {
  nombre: 'Funnel 1',
  etapas: [
    { key: 'lead_persona', label: 'Lead · persona', tone: '' },
    { key: 'lead_empresa', label: 'Lead · empresa', tone: '' },
    { key: 'nutricion', label: 'En nutrición', tone: 'cyan' },
    { key: 'llamada', label: 'Conversación reservada', tone: 'amber' },
    { key: 'propuesta', label: 'Propuesta', tone: 'violet' },
    { key: 'cliente', label: 'Cliente', tone: 'green' },
    { key: 'descartado', label: 'Descartado', tone: 'red' },
  ],
}

const FORMS = [
  {
    slug: RAMAS.persona.form,
    rama: 'persona',
    title: 'Autodiagnóstico · Para ti',
    pipeline: FUNNEL.nombre,
    stage: 'lead_persona',
    description: 'Web de Elena (repo SASbot01/elenafontecha), rama «Para mí». Preguntas que se adaptan al rol y a lo que quiere revisar; al enviar se calcula el perfil (Rodri, Laura o alta dirección) y la estación de entrada del recorrido. Entra en «Funnel 1», etapa «Lead · persona».',
  },
  {
    slug: RAMAS.empresa.form,
    rama: 'empresa',
    title: 'Autodiagnóstico · Empresa',
    pipeline: FUNNEL.nombre,
    stage: 'lead_empresa',
    description: 'Web de Elena (repo SASbot01/elenafontecha), rama «Para mi equipo o mi empresa»: sector, tamaño, momento, a quién va, necesidades, formato, plazo, presupuesto y quién decide. Al enviar se calcula el perfil de empresa y por dónde empezar. Entra en «Funnel 1», etapa «Lead · empresa». El nombre de la empresa va a la ficha del contacto.',
  },
  {
    slug: DECIDE.form,
    title: 'Autodiagnóstico · ¿Quién decide realmente cómo vives?',
    pipeline: FUNNEL.nombre,
    stage: 'lead_persona',
    description: 'Embudo de la web de Elena (/metodocentro/, repo SASbot01/elenafontecha): su lead magnet «¿Quién decide realmente cómo vives?» hecho formulario. Doce afirmaciones en cuatro dimensiones (tu tiempo, tus decisiones, tu voz, tu dirección), cada una del 1 al 5. Al enviar se calculan los cuatro subtotales (sobre 15), el total (sobre 60) y el resultado que le toca. Entra en «Funnel 1», etapa «Lead · persona».',
  },
]

const tipoCampo = (q) => (q.tipo === 'varios' ? 'multi' : q.tipo === 'texto' ? 'textarea' : 'select')
const etiqueta = (q) => q.labelCrm || (typeof q.label === 'function' ? q.label({}) : q.label)

const campo = (q) => ({
  key: q.key,
  label: etiqueta(q),
  type: tipoCampo(q),
  required: !q.opcional && !q.si,
  ...(q.options ? { options: q.options.map(valorDe) } : {}),
})

const calculado = (c) => ({ key: c.key, label: c.label, type: 'text', required: false })

// Los campos de «decide»: cada afirmación con sus cinco respuestas, escritas
// como las manda la página («3 · A veces»), y lo que se calcula al enviar.
const camposDecide = () => [
  ...PREGUNTAS.map((q) => ({
    key: q.key,
    label: `${q.dimension.nombre} ${q.n} · ${q.label}`,
    type: 'select',
    required: true,
    options: q.escala.map((_, k) => comoTexto(q, k + 1)),
  })),
  ...CALCULADOS_DECIDE.map(calculado),
]

export function formularios() {
  return FORMS.map((f) => ({
    ...f,
    fields: f.rama
      ? [campo(PUERTA), ...RAMAS[f.rama].preguntas.map(campo), ...CALCULADOS[f.rama].map(calculado)]
      : camposDecide(),
  }))
}

function sql(forms) {
  const q = (s) => `'${String(s).replace(/'/g, "''")}'`
  const bloques = forms.map((f) => `
  -- ── ${f.title} (${f.slug}) → «${f.pipeline}» / ${f.stage} ──
  select id into v_pipeline from crm_pipelines
   where client_id = v_client and name = ${q(f.pipeline)} limit 1;
  if v_pipeline is null then
    raise notice '[HELM] Elena no tiene el embudo ${f.pipeline.replace(/'/g, "''")}: ${f.slug} queda sin embudo.';
  end if;
  insert into helm_forms (client_id, slug, title, description, fields, active, pipeline_id, stage_key, booked_stage_key)
  values (
    v_client, ${q(f.slug)}, ${q(f.title)},
    ${q(f.description)},
    $json$${JSON.stringify(f.fields, null, 2)}$json$::jsonb,
    true, v_pipeline, ${q(f.stage)}, null
  )
  on conflict (client_id, slug) do update
     set title = excluded.title, description = excluded.description, fields = excluded.fields,
         active = true, pipeline_id = excluded.pipeline_id, stage_key = excluded.stage_key,
         booked_stage_key = excluded.booked_stage_key, updated_at = now();`).join('\n')

  return `-- HELM — Formularios del autodiagnóstico de la web de Elena Fontecha.
--
-- La web vive FUERA de HELM, en el repo SASbot01/elenafontecha (como las de
-- detrasdecamara.org o sergiofilm). Este archivo lo GENERA su
-- scripts/gen-form-valor-elena.mjs a partir de src/elena/diagnostico.js y
-- src/elena/decide.js: no lo edites a mano; cambia las preguntas allí, vuelve
-- a lanzar el script y copia la salida
-- (helm/helm_formulario_valor_elenafontecha.sql) aquí.
--
-- Tres formularios, los tres al embudo «Funnel 1»:
--   · valor y valor-empresa: uno por rama de la puerta («Para mí» / «Para mi
--     equipo o mi empresa») del autodiagnóstico con ramas (web larga y
--     formación gratis), cada uno por su etapa de entrada.
--   · decide: el del embudo corto (/metodocentro/), su lead magnet «¿Quién
--     decide realmente cómo vives?». Entra por «Lead · persona».
-- La página manda {slug:'elenafontecha', form:'valor' | 'valor-empresa' |
-- 'decide', ...} a https://helm.s4sf.net/api/formularios, que descarta toda
-- clave que el formulario no declare. Los datos de contacto (nombre, correo,
-- teléfono, empresa) no van como campos: viven en la ficha del contacto.
--
-- El despliegue del minipc reconstruye el frontend pero no corre migraciones:
-- estos formularios se aplicaron también en vivo con supabase.js.
--
-- Idempotente: se puede aplicar más de una vez sin duplicar nada.

do $$
declare
  v_client   uuid;
  v_pipeline uuid;
begin
  select id into v_client from clients
   where id = '${CLIENT_ID}' or lower(slug) = 'elenafontecha' limit 1;

  if v_client is null then
    raise notice '[HELM] No encuentro el perfil de Elena Fontecha. Los formularios NO se han creado.';
    return;
  end if;

  -- ── Embudo «${FUNNEL.nombre}»: se crea si no existe (si ya existe, no se tocan sus etapas) ──
  select id into v_pipeline from crm_pipelines
   where client_id = v_client and name = ${q(FUNNEL.nombre)} limit 1;
  if v_pipeline is null then
    insert into crm_pipelines (client_id, name, stages, is_default)
    values (v_client, ${q(FUNNEL.nombre)}, $stages$${JSON.stringify(FUNNEL.etapas)}$stages$::jsonb, false);
  end if;
${bloques}

  raise notice '[HELM] Autodiagnóstico de Elena Fontecha listo (valor + valor-empresa + decide).';
end $$;
`
}

const forms = formularios()
if (process.argv.includes('--json')) {
  process.stdout.write(JSON.stringify({ clientId: CLIENT_ID, funnel: FUNNEL, forms }))
} else {
  writeFileSync(SALIDA, sql(forms))
  for (const f of forms) console.log(`${f.slug}: ${f.fields.length} campos → «${f.pipeline}» / ${f.stage}`)
  console.log('Escrito', SALIDA)
}
