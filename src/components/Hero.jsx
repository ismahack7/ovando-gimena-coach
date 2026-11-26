import { WaIcon } from './Icons.jsx'
import { wa } from '../utils/helpers.js'

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-in">
        <p className="hero-tag">Entrenamiento personalizado</p>
        <h1>Tu mejor versión se entrena.</h1>
        <p className="hero-sub">Rutinas hechas para tus objetivos, plan de alimentación y acompañamiento real. Empezá hoy y medí tu cambio semana a semana.</p>
        <div className="hero-cta">
          <a className="btn" href={wa('Hola Gimena, quiero empezar mi cambio físico.')} target="_blank" rel="noreferrer"><WaIcon /> Hablemos por WhatsApp</a>
          <a className="btn btn-ghost" href="#planes">Ver planes</a>
        </div>
      </div>
      <div className="hero-mark" aria-hidden="true">GO</div>
    </section>
  )
}
