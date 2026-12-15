import { lazy, useRef } from 'react'
import { ArrowDown, UtensilsCrossed } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { sceneProgress } from '../lib/progress'
import { scrollToId } from '../lib/scroll'
import { useGsap } from '../hooks/useGsap'
import { hero } from '../data/content'
import { restaurant } from '../data/restaurant'
import { img, altOf } from '../data/images'
import { todayHours } from '../lib/hours'
import { Lazy3D } from '../components/three/Lazy3D'
import { RevealText } from '../components/ui/RevealText'
import { Button } from '../components/ui/Button'
import { WhatsAppIcon } from '../components/ui/icons'
import '../styles/hero.css'

const HeroStage = lazy(() => import('../components/three/HeroStage'))

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const today = todayHours()

  useGsap(() => {
    const q = gsap.utils.selector(root)
    // entrada
    gsap.from(q('.hero__bg img'), { scale: 1.25, opacity: 0, duration: 2.2, ease: 'expo.out' })
    gsap.from(q('.hero__eyebrow, .hero__lead, .hero__cta > *, .hero__today'), {
      y: 30,
      opacity: 0,
      duration: 1.1,
      stagger: 0.1,
      delay: 0.8,
      ease: 'power3.out',
    })
    gsap.from(q('.hero__word'), { opacity: 0, scale: 0.92, duration: 2, delay: 0.3, ease: 'expo.out' })

    // saída cinematográfica: o prato voa em direção à câmera enquanto o texto recua
    const tl = gsap
      .timeline({ defaults: { ease: 'none' } })
      .to(q('.hero__content'), { yPercent: -22, opacity: 0, scale: 0.96 }, 0)
      .to(q('.hero__bg img'), { scale: 1.3, yPercent: 8 }, 0)
      .to(q('.hero__word'), { xPercent: -14, opacity: 0.4 }, 0)
      .to(q('.hero__glow'), { scale: 2.2, opacity: 0.0 }, 0)
      .to(q('.hero__scrim'), { opacity: 1 }, 0.35)
      .to(q('.hero__hint'), { opacity: 0, y: 20 }, 0)
    ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: '+=100%',
      pin: true,
      pinSpacing: false,
      scrub: 0.5,
      animation: tl,
      anticipatePin: 1,
      onUpdate: (s) => (sceneProgress.hero = s.progress),
    })
  }, root)

  return (
    <section id="top" className="hero" ref={root} aria-label="Apresentação">
      <div className="hero__bg" aria-hidden>
        <img src={img('cover-costela')} alt="" fetchPriority="high" decoding="async" />
        <div className="hero__shade" />
      </div>
      <div className="hero__glow" aria-hidden />
      <div className="hero__word" aria-hidden>
        RESENHA
      </div>

      <div className="hero__stage" aria-hidden>
        <Lazy3D
          eager
          rootMargin="0px"
          fallback={<img src={img('sushi-caviar')} alt={altOf('sushi-caviar')} />}
        >
          {(p) => <HeroStage {...p} />}
        </Lazy3D>
      </div>

      <div className="hero__content container">
        <p className="hero__eyebrow kicker">{hero.eyebrow}</p>
        <RevealText as="h1" className="display hero__title" lines={hero.lines} accent={[1]} immediate delay={0.35} />
        <p className="hero__lead lead">{hero.lead}</p>
        <div className="hero__cta">
          <Button href="#universo" onClick={(e) => (e.preventDefault(), scrollToId('universo'))} icon={<UtensilsCrossed size={18} />} size="lg">
            Conhecer o cardápio
          </Button>
          <Button href={restaurant.whatsappOrder} external variant="ghost" size="lg" icon={<WhatsAppIcon width={18} height={18} />}>
            Fazer pedido
          </Button>
        </div>
        <p className="hero__today">
          <span className="dot" aria-hidden /> Hoje, {today.day.toLowerCase()}: almoço {today.lunch} · jantar {today.dinner}
        </p>
      </div>

      <div className="hero__hint" aria-hidden>
        <span>Role</span>
        <ArrowDown size={16} />
      </div>
      <div className="hero__scrim" aria-hidden />
    </section>
  )
}
