// Arranca el píxel de Meta y el aviso de cookies (ver medicion.js).
import { iniciaMedicion } from './medicion.js'

iniciaMedicion(import.meta.env.VITE_META_PIXEL_ID || '')
