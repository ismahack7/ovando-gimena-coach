import { WaIcon, IgIcon, FbIcon } from './Icons.jsx'
import { CONFIG } from '../data/content.js'
import { wa } from '../utils/helpers.js'

export default function Contacto() {
  return (
    <section className="section contacto" id="contacto">
      <h2>Empecemos hoy</h2>
      <p className="lead">Contame tu objetivo y te respondo por WhatsApp.</p>
      <a className="btn btn-lg" href={wa('Hola Gimena, quiero empezar mi cambio físico.')} target="_blank" rel="noreferrer"><WaIcon /> Escribir por WhatsApp</a>
      <div className="redes">
        <a href={`https://www.instagram.com/${CONFIG.instagram}/`} target="_blank" rel="noreferrer"><IgIcon /> @{CONFIG.instagram}</a>
        <a href={`https://www.facebook.com/${CONFIG.facebook}`} target="_blank" rel="noreferrer"><FbIcon /> {CONFIG.facebook}</a>
      </div>
    </section>
  )
}
