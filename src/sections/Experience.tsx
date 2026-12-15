import { useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useGsap } from '../hooks/useGsap'
import { experience, marquee } from '../data/content'
import { RevealText } from '../components/ui/RevealText'
import { ParallaxImg } from '../components/ui/ParallaxImg'
import { Marquee } from '../components/ui/Marquee'
import '../styles/experience.css'

/** "40+", "100", "7/7", "500g" → anima apenas a parte numérica. */
function CountFact({ value, label }: { value: string; label: string }) {
  const el = useRef<HTMLElement>(null)
  const m = value.match(/^(\d+)(.*)$/)
  useGsap(() => {
    if (!m || value.includes('/')) return
    const target = parseInt(m[1], 10)
    const num = el.current!.querySelector('.num')!
    const o = { v: 0 }
    gsap.to(o, {
      v: target,
      duration: 1.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el.current, start: 'top 90%', once: true },
      onUpdate: () => (num.textContent = String(Math.round(o.v))),
    })
  }, el)
  return (
    <div className="fact" ref={el as never}>
      <strong className="display">
        <span className="num">{m ? m[1] : value}</span>
        {m ? m[2] : ''}
      </strong>
      <span>{label}</span>
    </div>
  )
}

export function Experience() {
  const root = useRef<HTMLElement>(null)

  useGsap(() => {
    const q = gsap.utils.selector(root)
    gsap.from(q('.exp__text p'), {
      y: 40,
      opacity: 0,
      duration: 1.1,
      stagger: 0.15,
      scrollTrigger: { trigger: q('.exp__text')[0], start: 'top 80%', once: true },
    })
    // camadas flutuando em velocidades diferentes
    gsap.to(q('.exp__float--a'), { yPercent: -40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
    gsap.to(q('.exp__float--b'), { yPercent: 30, rotate: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1.4 } })
    gsap.from(q('.fact'), {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      scrollTrigger: { trigger: q('.facts')[0], start: 'top 88%', once: true },
    })
  }, root)

  return (
    <>
      <Marquee items={marquee} />
      <section id="experiencia" className="exp section-pad" ref={root}>
        <div className="exp__float exp__float--a" aria-hidden>
          RESENHA
        </div>
        <div className="exp__float exp__float--b" aria-hidden>
          ✦
        </div>
        <div className="container exp__grid">
          <div className="exp__copy">
            <p className="kicker">{experience.kicker}</p>
            <RevealText className="display h-lg exp__title" lines={experience.title} accent={[2]} />
            <div className="exp__text">
              {experience.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'lead' : 'muted'}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="exp__photos" aria-label="Pratos do Resenha">
            <ParallaxImg name="boteco-moda-da-casa" className="exp__ph exp__ph--1" speed={9} cursor="ver" position="50% 45%" />
            <ParallaxImg name="sushi-temaki" className="exp__ph exp__ph--2" speed={18} zoom={[1.2, 1.02]} cursor="ver" />
            <ParallaxImg name="burger-sweet" className="exp__ph exp__ph--3" speed={14} cursor="ver" position="50% 40%" />
          </div>
        </div>

        <div className="container">
          <div className="facts">
            {experience.facts.map((f) => (
              <CountFact key={f.label} {...f} />
            ))}
          </div>
          <p className="facts__note muted">{experience.footnote}</p>
        </div>
      </section>
    </>
  )
}
