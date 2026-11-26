import { PLANES } from '../data/content.js'
import { wa, money } from '../utils/helpers.js'

export default function Planes() {
  return (
    <section className="section" id="planes">
      <h2>Elegí tu plan</h2>
      <p className="lead">Cada plan suma más acompañamiento. Escribime y lo armamos juntas.</p>
      <div className="grid-planes">
        {PLANES.map((p) => (
          <article key={p.nombre} className={`plan plan-${p.nombre.toLowerCase()}${p.destacado ? ' top' : ''}`}>
            {p.destacado && <span className="badge">Más completo</span>}
            <h3>{p.nombre}</h3>
            <p className="precio">{money(p.precio)}<small> / mes</small></p>
            <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <a className="btn" href={wa(`Hola Gimena, me interesa el plan ${p.nombre}.`)} target="_blank" rel="noreferrer">Quiero el plan {p.nombre}</a>
          </article>
        ))}
      </div>
    </section>
  )
}
