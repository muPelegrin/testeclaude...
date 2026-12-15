import { useEffect } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll } from './lib/scroll'
import { Navbar } from './components/ui/Navbar'
import { Cursor } from './components/ui/Cursor'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { StickyOrder } from './components/ui/StickyOrder'
import { Hero } from './sections/Hero'
import { Experience } from './sections/Experience'
import { UniverseSection } from './sections/Universe'
import { Japanese } from './sections/Japanese'
import { Burger } from './sections/Burger'
import { Table } from './sections/Table'
import { Reviews } from './sections/Reviews'
import { Order } from './sections/Order'
import { Location } from './sections/Location'
import { Footer } from './sections/Footer'

export default function App() {
  useEffect(() => {
    const stop = initSmoothScroll()
    // recalcula posições depois que fontes e imagens assentam
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      window.removeEventListener('load', refresh)
      stop()
    }
  }, [])

  return (
    <>
      <a className="skip" href="#experiencia">
        Pular para o conteúdo
      </a>
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <UniverseSection />
        <Japanese />
        <Burger />
        <Table />
        <Reviews />
        <Order />
        <Location />
      </main>
      <Footer />
      <StickyOrder />
    </>
  )
}
