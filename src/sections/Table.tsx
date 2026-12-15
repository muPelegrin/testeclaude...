import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useGsap } from '../hooks/useGsap'
import { table } from '../data/content'
import { restaurant } from '../data/restaurant'
import { RevealText } from '../components/ui/RevealText'
import { ParallaxImg } from '../components/ui/ParallaxImg'
import { Button } from '../components/ui/Button'
import { InstagramIcon } from '../components/ui/icons'
import '../styles/table.css'

const SHOTS = [
  { name: 'boteco-panceta', cap: 'Panceta Resenha', cls: 'g1', speed: 8 },
  { name: 'prato-picanha', cap: 'Picanha carreteiro', cls: 'g2', speed: 16 },
  { name: 'sushi-poke', cap: 'Poke de salmão', cls: 'g3', speed: 10 },
  { name: 'burger-texas', cap: 'Texas Burger', cls: 'g4', speed: 18 },
  { name: 'prato-risoto-camarao', cap: 'Risoto de camarão com palmito', cls: 'g5', speed: 9 },
  { name: 'boteco-fritas', cap: 'Fritas com cheddar e bacon', cls: 'g6', speed: 14 },
  { name: 'sushi-tepan', cap: 'Tepan de mignon cremoso', cls: 'g7', speed: 8 },
  { name: 'prato-bavette', cap: 'Bavette ao sugo com parmegiana', cls: 'g8', speed: 12 },
] as const

export function Table() {
  const root = useRef<HTMLElement>(null)

  useGsap(() => {
    const q = gsap.utils.selector(root)
    q('.gal__item').forEach((el, i) => {
      gsap.from(el, {
        clipPath: 'inset(12% 12% 12% 12%)',
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        delay: (i % 2) * 0.1,
      })
    })
    // legendas deslizam em velocidade diferente das fotos
    q('.gal__cap').forEach((c, i) => {
      gsap.fromTo(c, { y: 30 }, { y: -30 - (i % 3) * 10, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    gsap.to(q('.tbl__word'), { xPercent: -30, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
  }, root)

  return (
    <section id="mesa" className="tbl section-pad" ref={root}>
      <div className="tbl__word" aria-hidden>
        A MESA A MESA A MESA
      </div>
      <div className="container">
        <header className="tbl__head">
          <div>
            <p className="kicker">{table.kicker}</p>
            <RevealText className="display h-lg" lines={table.title} accent={[1]} />
          </div>
          <p className="lead">{table.lead}</p>
        </header>

        <div className="gal">
          {SHOTS.map((s) => (
            <figure key={s.name} className={`gal__item gal__item--${s.cls}`}>
              <ParallaxImg name={s.name} speed={s.speed} zoom={[1.08, 1.0]} cursor="ver" />
              <figcaption className="gal__cap">{s.cap}</figcaption>
            </figure>
          ))}
        </div>

        <div className="tbl__cta">
          <p className="display">{table.instagramCta}</p>
          <Button href={restaurant.instagram} external variant="ghost" size="lg" icon={<InstagramIcon width={18} height={18} />}>
            {restaurant.handle}
          </Button>
        </div>
      </div>
    </section>
  )
}
