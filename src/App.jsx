import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Frases from './components/Frases.jsx'
import Resultados from './components/Resultados.jsx'
import Planes from './components/Planes.jsx'
import Contacto from './components/Contacto.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { CONFIG } from './data/content.js'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Frases />
        <Resultados />
        <Planes />
        <Contacto />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {CONFIG.nombre}. Todos los derechos reservados.</footer>
      <WhatsAppFloat />
    </>
  )
}
