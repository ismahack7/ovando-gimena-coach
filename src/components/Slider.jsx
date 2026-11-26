import { useState } from 'react'

export default function Slider({ item }) {
  const [pos, setPos] = useState(50)
  return (
    <figure className="card-cambio">
      <div className="ba">
        <div className="ba-img despues" style={item.despues ? { backgroundImage: `url(${item.despues})` } : null}>
          {!item.despues && <span>Foto después</span>}
        </div>
        <div className="ba-img antes" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, ...(item.antes ? { backgroundImage: `url(${item.antes})` } : null) }}>
          {!item.antes && <span>Foto antes</span>}
        </div>
        <div className="ba-line" style={{ left: `${pos}%` }}><b /></div>
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={`Comparar antes y después: ${item.nombre}`} />
      </div>
      <figcaption><strong>{item.nombre}</strong><span>{item.detalle}</span></figcaption>
    </figure>
  )
}
