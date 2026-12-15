import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { useGsap } from '../hooks/useGsap'
import { universes } from '../data/content'
import type { Universe as U } from '../data/content'
import { altOf, img } from '../data/images'
import { RevealText } from '../components/ui/RevealText'
import { Button } from '../components/ui/Button'
import '../styles/universe.css'

const BUBBLES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 10 + ((i * 53) % 46),
  dur: 7 + ((i * 29) % 9),
  delay: -((i * 17) % 11),
}))

function Drinks() {
  return (
    <div className="drinks" aria-hidden>
      {BUBBLES.map((b, i) => (
        <i
          key={i}
          style={{ left: `${b.left}%`, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
        />
      ))}
      <span className="drinks__word display">À SUA SAÚDE</span>
    </div>
  )
}

function Panel({ u }: { u: U }) {
  return (
    <article className="panel" id={`u-${u.id}`} style={{ ['--accent' as string]: u.accent }}>
      <div className="panel__media" data-cursor={u.image ? 'ver' : undefined}>
        <div className="panel__frame">
          {u.image ? (
            <img src={img(u.image)} alt={altOf(u.image)} loading="lazy" decoding="async" style={{ objectPosition: u.imagePos ?? '50% 50%' }} />
          ) : (
            <Drinks />
          )}
        </div>
        <span className="panel__idx display" aria-hidden>
          {u.index}
        </span>
      </div>
      <div className="panel__body">
        <p className="kicker">{u.kicker}</p>
        <h3 className="display panel__title">{u.title}</h3>
        <p className="panel__text">{u.text}</p>
        <ul className="chips" aria-label={`Destaques de ${u.title.toLowerCase()}`}>
          {u.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function UniverseSection() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGsap(() => {
    const mm = gsap.matchMedia()

    // Desktop: rolagem horizontal com pin e profundidade nas imagens
    mm.add('(min-width: 900px)', () => {
      const el = root.current!
      el.classList.add('is-h')
      const t = track.current!
      const dist = () => t.scrollWidth - window.innerWidth
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.uni__pin',
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (s) => gsap.set('.uni__bar i', { scaleX: s.progress }),
        },
      })
      gsap.utils.toArray<HTMLElement>('.panel').forEach((p) => {
        const im = p.querySelector('.panel__frame img, .drinks')
        if (im) {
          gsap.fromTo(
            im,
            { xPercent: -4, scale: 1.2 },
            {
              xPercent: 4,
              scale: 1.1,
              ease: 'none',
              scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        }
        const idx = p.querySelector('.panel__idx')
        if (idx)
          gsap.fromTo(
            idx,
            { xPercent: 30 },
            { xPercent: -30, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } },
          )
        const body = p.querySelector('.panel__body')
        if (body)
          gsap.from(body.children, {
            y: 40,
            opacity: 0,
            stagger: 0.08,
            duration: 0.8,
            scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 75%', toggleActions: 'play none none reverse' },
          })

        // inclinação com o cursor (profundidade)
        const media = p.querySelector<HTMLElement>('.panel__media')
        if (media && !('ontouchstart' in window)) {
          const rx = gsap.quickTo(media, 'rotationX', { duration: 0.6, ease: 'power3' })
          const ry = gsap.quickTo(media, 'rotationY', { duration: 0.6, ease: 'power3' })
          gsap.set(media, { transformPerspective: 1000 })
          media.addEventListener('pointermove', (e) => {
            const r = media.getBoundingClientRect()
            ry(((e.clientX - r.left) / r.width - 0.5) * 9)
            rx(-((e.clientY - r.top) / r.height - 0.5) * 7)
          })
          media.addEventListener('pointerleave', () => (rx(0), ry(0)))
        }
      })
      return () => el.classList.remove('is-h')
    })

    // Mobile / tablet: pilha vertical com revelação
    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray<HTMLElement>('.panel').forEach((p) => {
        gsap.from(p.querySelectorAll('.panel__media, .panel__body > *'), {
          y: 50,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          scrollTrigger: { trigger: p, start: 'top 82%', once: true },
        })
        const im = p.querySelector('.panel__frame img')
        if (im)
          gsap.fromTo(im, { scale: 1.2 }, { scale: 1.0, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
    ScrollTrigger.refresh()
    return () => mm.revert()
  }, root)

  return (
    <section id="universo" className="uni" ref={root} aria-labelledby="uni-title">
      <div className="uni__pin">
        <div className="uni__track" ref={track}>
          <header className="uni__intro">
            <p className="kicker">02 — Universo gastronômico</p>
            <RevealText as="h2" className="display h-lg" lines={['UM CARDÁPIO,', 'CINCO MESAS.']} accent={[1]} />
            <p className="lead">Cada universo tem sua personalidade. Todos cabem na mesma resenha.</p>
            <span className="uni__swipe" aria-hidden>
              Role <ArrowRight size={16} />
            </span>
            <span id="uni-title" className="sr-only">
              Universo gastronômico do Resenha
            </span>
          </header>
          {universes.map((u) => (
            <Panel key={u.id} u={u} />
          ))}
          <aside className="uni__outro">
            <p className="display">E SE A FOME FOR DE TUDO?</p>
            <Button href="#pedido" onClick={(e) => (e.preventDefault(), scrollToId('pedido'))} icon={<ArrowRight size={18} />} size="lg">
              Fazer meu pedido
            </Button>
          </aside>
        </div>
        <div className="uni__bar" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  )
}
