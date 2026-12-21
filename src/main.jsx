import './navidad.js'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ElenaValor from './ElenaValor.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ElenaValor />
  </StrictMode>,
)
