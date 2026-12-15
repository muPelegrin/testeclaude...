import { lazy, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { sceneProgress } from '../lib/progress'
import { useGsap } from '../hooks/useGsap'
import { japanese } from '../data/content'
import { altOf, img } from '../data/images'
import { Lazy3D } from '../components/three/Lazy3D'
import { RevealText } from '../components/ui/RevealText'
import { Marquee } from '../components/ui/Marquee'
import '../styles/japanese.css'

const JapaneseStage = lazy(() => import('../components/three/JapaneseStage'))

const FLOATS = [
  { name: 'sushi-poke', cls: 'jp__ph--1' },
  { name: 'sushi-carpaccio', cls: 'jp__ph--2' },
  { name: 'sushi-temaki', cls: 'jp__ph--3' },
  { name: 'sushi-ceviche', cls: 'jp__ph--4' },
] as const

export function Japanese() {
  const root = useRef<HTMLElement>(null)

  useGsap(() => {
    const el = root.current!
    const mm = gsap.matchMedia()
    mm.add('(min-width: 0px)', () => {
      el.classList.add('is-anim')
      const q = gsap.utils.selector(el)
      const steps = q('.jp__step')
      const wide = window.innerWidth >= 900

      gsap.set(steps, { autoAlpha: 0, y: 40 })
      gsap.set(steps[0], { autoAlpha: 1, y: 0 })

      const tl = gsap.timeline({ defaults: { ease: 'none' } })
      tl.fromTo(q('.jp__bg img'), { scale: 1.05, yPercent: 0 }, { scale: 1.4, yPercent: -6, duration: 3 }, 0)
      tl.fromTo(q('.jp__word'), { xPercent: 8 }, { xPercent: -42, duration: 3 }, 0)
      // 3 passos de texto, cada um com entrada e saída
      steps.forEach((s, i) => {
        if (i > 0) tl.to(s, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, i - 0.05)
        if (i < steps.length - 1) tl.to(s, { autoAlpha: 0, y: -40, duration: 0.25, ease: 'power2.in' }, i + 0.8)
        if (i > 0) tl.to(q('.jp__count i'), { yPercent: -100 * i, duration: 0.01 }, i - 0.05)
      })
      // fotos em camadas, cada uma com velocidade própria
      const speeds = wide ? [[0.15, 2.6, -170], [0.7, 2.8, -190], [1.3, 2.5, -150], [1.9, 2.6, -180]] : [[0.1, 2.4, -150], [1.4, 2.5, -170]]
      FLOATS.slice(0, speeds.length).forEach((_, i) => {
        const [at, dur, to] = speeds[i]
        tl.fromTo(q(`.jp__ph--${i + 1}`), { yPercent: 130, rotate: i % 2 ? 4 : -4 }, { yPercent: to, rotate: i % 2 ? -3 : 3, duration: dur }, at)
      })

      ScrollTrigger.create({
        trigger: q('.jp__pin')[0],
        start: 'top top',
        end: '+=320%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        animation: tl,
        onUpdate: (s) => (sceneProgress.japanese = s.progress),
      })
      gsap.from(q('.special'), {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        scrollTrigger: { trigger: q('.jp__after')[0], start: 'top 80%', once: true },
      })
      return () => el.classList.remove('is-anim')
    })
    return () => mm.revert()
  }, root)

  return (
    <section id="japonesa" className="jp" ref={root} aria-labelledby="jp-title">
      <div className="jp__pin">
        <div className="jp__bg" aria-hidden>
          <img src={img('sushi-caviar')} alt="" loading="lazy" decoding="async" />
          <div className="jp__shade" />
        </div>
        <div className="jp__word" aria-hidden>
          ORIENTAL
        </div>

        {FLOATS.map((f) => (
          <figure key={f.name} className={`jp__ph ${f.cls}`} data-cursor="ver">
            <img src={img(f.name)} alt={altOf(f.name)} loading="lazy" decoding="async" />
          </figure>
        ))}

        <div className="jp__stage" aria-hidden>
          <Lazy3D fallback={<img src={img('sushi-hossomaki')} alt={altOf('sushi-hossomaki')} />}>
            {(p) => <JapaneseStage {...p} />}
          </Lazy3D>
        </div>

        <div className="jp__copy container">
          <p className="kicker">{japanese.kicker}</p>
          <RevealText as="h2" className="display h-lg" lines={japanese.title} accent={[1]} />
          <span id="jp-title" className="sr-only">
            Experiência japonesa
          </span>
          <div className="jp__steps">
            {japanese.steps.map((s, i) => (
              <div className="jp__step" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="jp__n" aria-hidden>
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>
          <div className="jp__count" aria-hidden>
            <span>
              <i>01</i>
              <i>02</i>
              <i>03</i>
            </span>
            <em>/ 03</em>
          </div>
        </div>
      </div>

      <div className="jp__after">
        <Marquee items={japanese.menuWords} outline reverse />
        <div className="container jp__specials">
          <div className="jp__specials-head">
            <p className="kicker">Dias especiais</p>
            <p className="muted">{japanese.specialsNote}</p>
          </div>
          <div className="jp__specials-grid">
            {japanese.specials.map((s) => (
              <article className="special" key={s.name}>
                <span className="special__day display">{s.day}</span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
