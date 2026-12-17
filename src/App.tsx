import { useRef } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Production } from './components/Production'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useInView, useRevealOnScroll } from './hooks'

export default function App() {
  const nameRef = useRef<HTMLHeadingElement>(null)
  const nameVisible = useInView(nameRef, '-64px 0px 0px 0px')
  useRevealOnScroll()

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header showName={!nameVisible} />
      <main id="contenido">
        <Hero nameRef={nameRef} />
        <About />
        <Production />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
