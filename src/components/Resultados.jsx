import Slider from './Slider.jsx'
import { CAMBIOS } from '../data/content.js'

export default function Resultados() {
  return (
    <section className="section" id="resultados">
      <h2>Resultados reales</h2>
      <p className="lead">Deslizá para ver el antes y el después.</p>
      <div className="grid-cambios">{CAMBIOS.map((c) => <Slider key={c.nombre} item={c} />)}</div>
    </section>
  )
}
