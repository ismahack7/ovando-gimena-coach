import { CONFIG } from '../data/content.js'

export const wa = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`
export const money = (n) => '$' + n.toLocaleString('es-AR')
