import { LEGALES } from './legales.js'

// Los enlaces legales del pie. `className` lo pone cada página.
export default function Legales({ className }) {
  return (
    <nav className={className} aria-label="Información legal">
      {LEGALES.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.nombre}</a>
      ))}
    </nav>
  )
}
