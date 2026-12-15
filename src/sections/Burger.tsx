import { lazy, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { sceneProgress } from '../lib/progress'
import { useGsap } from '../hooks/useGsap'
import { burger } from '../data/content'
import { img, altOf } from '../data/images'
import { Lazy3D } from '../components/three/Lazy3D'
import { RevealText } from '../components/ui/RevealText'
import { ParallaxImg } from '../components/ui/ParallaxImg'
import { Marquee } from '../components/ui/Marquee'
import '../styles/burger.css'

const BurgerStage = lazy(() => import('../components/three/BurgerStage'))

export function Burger() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(-1)

  useGsap(() => {
    const el = root.current!
    const mm = gsap.matchMedia()
    mm.add('(min-width: 0px)', () => {
      el.classList.add('is-anim')
      const q = gsap.utils.selector(el)
      ScrollTrigger.create({
        trigger: q('.bg__pin')[0],
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (s) => (sceneProgress.burger = s.progress),
      })
      // aproximação e afastamento das fotos reais
      gsap.utils.toArray<HTMLElement>('.bg__zoom').forEach((f, i) => {
        gsap.fromTo(
          f,
          { scale: i % 2 ? 1.25 : 0.82, yPercent: i % 2 ? -8 : 10 },
          { scale: i % 2 ? 0.88 : 1.18, yPercent: i % 2 ? 8 : -10, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: 0.8 } },
        )
      })
      gsap.from(q('.sig li'), {
        y: 24,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        scrollTrigger: { trigger: q('.sig')[0], start: 'top 85%', once: true },
      })
      return () => el.classList.remove('is-anim')
    })
    return () => mm.revert()
  }, root)

  const shown = active < 0 ? 0 : active

  return (
    <section id="burger" className="bg" ref={root} aria-labelledby="bg-title">
      <div className="bg__pin">
        <div className="bg__bg" aria-hidden>
          <img src={img('burger-insano')} alt="" loading="lazy" decoding="async" />
          <div className="bg__shade" />
        </div>
        <div className="bg__stage" aria-hidden>
          <Lazy3D fallback={<img src={img('burger-big-cheddar')} alt={altOf('burger-big-cheddar')} />}>
            {(p) => <BurgerStage {...p} onActive={setActive} />}
          </Lazy3D>
        </div>
        <div className="bg__copy container">
          <p className="kicker">{burger.kicker}</p>
          <RevealText as="h2" className="display h-lg" lines={burger.title} accent={[1]} />
          <span id="bg-title" className="sr-only">
            Hamburgueria artesanal
          </span>
          <p className="lead bg__lead">{burger.lead}</p>
          <ol className="layers" aria-label="Camadas do hambúrguer, de cima para baixo">
            {burger.layers.map((l, i) => (
              <li key={i} className={i === active ? 'is-on' : ''} aria-current={i === active ? 'true' : undefined}>
                <span className="layers__n">0{i + 1}</span>
                <span className="layers__name">{l.name}</span>
                <span className="layers__note">{l.note}</span>
              </li>
            ))}
          </ol>
          <p className="bg__now" aria-hidden>
            <b>{burger.layers[shown].name}</b>
            <span>{burger.layers[shown].note}</span>
          </p>
        </div>
      </div>

      <div className="bg__after">
        <div className="container bg__photos">
          <div className="bg__zoom bg__zoom--1">
            <ParallaxImg name="burger-big-cheddar" speed={6} zoom={[1.05, 1]} cursor="ver" />
          </div>
          <div className="bg__zoom bg__zoom--2">
            <ParallaxImg name="burger-cream" speed={6} zoom={[1.05, 1]} cursor="ver" />
          </div>
          <div className="bg__zoom bg__zoom--3">
            <ParallaxImg name="burger-pesto" speed={6} zoom={[1.05, 1]} cursor="ver" />
          </div>
        </div>
        <div className="container sig">
          <p className="kicker">Do cardápio</p>
          <ul>
            {burger.signature.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <Marquee items={['Brioche', '200 g', 'Queijo em dobro', 'Bacon crocante', 'Cream cheese', 'Geleia de pimenta']} outline />
      </div>
    </section>
  )
}
