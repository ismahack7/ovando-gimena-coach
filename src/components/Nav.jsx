import { useState } from 'react'
import { wa } from '../utils/helpers.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['Frases', '#frases'], ['Resultados', '#resultados'], ['Planes', '#planes'], ['Contacto', '#contacto']]
  return (
    <header className="nav">
      <a className="logo" href="#inicio">Gimena <span>Ovando</span></a>
      <button className="burger" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
      <nav className={open ? 'links open' : 'links'}>
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a className="btn btn-sm" href={wa('Hola Gimena, quiero empezar mi cambio físico.')} target="_blank" rel="noreferrer">Escribime</a>
      </nav>
    </header>
  )
}
