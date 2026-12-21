import '../navidad.js'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ElenaLarga from './ElenaLarga.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ElenaLarga />
  </StrictMode>,
)
