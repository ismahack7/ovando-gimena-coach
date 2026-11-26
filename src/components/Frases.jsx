import { useEffect, useState } from 'react'
import { FRASES } from '../data/content.js'

export default function Frases() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % FRASES.length), 5500)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="section frases" id="frases">
      <blockquote key={i} className="frase">{FRASES[i]}</blockquote>
      <div className="dots">
        {FRASES.map((_, n) => (
          <button key={n} className={n === i ? 'dot on' : 'dot'} aria-label={`Frase ${n + 1}`} onClick={() => setI(n)} />
        ))}
      </div>
    </section>
  )
}
