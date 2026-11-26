import { WaIcon } from './Icons.jsx'
import { wa } from '../utils/helpers.js'

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={wa('Hola Gimena, quiero más información.')} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp"><WaIcon /></a>
  )
}
