#!/usr/bin/env node
// Imprime en JSON los formularios de helm_forms de los autodiagnósticos de los
// PDF de Elena (src/elena/autodiagnosticos.js), para aplicarlos en HELM:
//
//   node scripts/gen-forms-pdf-elena.mjs            los doce
//   node scripts/gen-forms-pdf-elena.mjs cuaderno-mano cuaderno-querer   solo esos
//
// Seis los comparte con la formación (elena-academia): ahí llevan alguna pregunta
// más, así que esos se suben desde allí y no con este script.
import { AUTODIAGNOSTICOS, camposCrm } from '../src/elena/autodiagnosticos.js'

const solo = process.argv.slice(2)
process.stdout.write(JSON.stringify(AUTODIAGNOSTICOS
  .filter((a) => !solo.length || solo.includes(a.form))
  .map((a) => ({
    slug: a.form,
    title: `Autodiagnóstico ${a.n} · ${a.titulo}`,
    description: `PDF de Elena «${a.titulo}» hecho formulario en la web: /metodocentro${a.n} (repo SASbot01/elenafontecha).${a.palabra ? ` Palabra clave: ${a.palabra}.` : ''}`,
    fields: camposCrm(a),
  })), null, 1))
