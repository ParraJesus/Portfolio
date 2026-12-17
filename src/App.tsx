import { useRef } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Tower } from './components/Tower'
import { Certifications } from './components/Certifications'
import { Production } from './components/Production'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useRevealOnScroll } from './hooks'

export default function App() {
  const nameRef = useRef<HTMLHeadingElement>(null)
  useRevealOnScroll()

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero nameRef={nameRef} />
        <About />
        <Tower />
        <Production />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
