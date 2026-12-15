import { useRef } from 'react'
import { Star, ArrowUpRight } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { useGsap } from '../hooks/useGsap'
import { reviews } from '../data/content'
import { ratings, delivery } from '../data/restaurant'
import { RevealText } from '../components/ui/RevealText'
import { Button } from '../components/ui/Button'
import { ParallaxImg } from '../components/ui/ParallaxImg'
import '../styles/reviews.css'

const fmt = (n: number) => n.toFixed(1).replace('.', ',')

export function Reviews() {
  const root = useRef<HTMLElement>(null)
  const r = ratings.aiqfome

  useGsap(() => {
    const q = gsap.utils.selector(root)
    const o = { v: 0, c: 0 }
    gsap.to(o, {
      v: r.score,
      c: r.count,
      duration: 2.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: q('.rv__score')[0], start: 'top 80%', once: true },
      onUpdate: () => {
        q('.rv__num')[0].textContent = fmt(o.v)
        q('.rv__count b')[0].textContent = String(Math.round(o.c))
      },
    })
    gsap.fromTo(q('.bar i'), { scaleX: 0 }, { scaleX: (_, el) => Number((el as HTMLElement).dataset.v) / 5, duration: 1.6, ease: 'expo.out', stagger: 0.15, scrollTrigger: { trigger: q('.bars')[0], start: 'top 85%', once: true } })
    gsap.from(q('.rv__stars svg'), { scale: 0, rotate: -90, stagger: 0.09, duration: 0.7, ease: 'back.out(2.4)', scrollTrigger: { trigger: q('.rv__stars')[0], start: 'top 90%', once: true } })
  }, root)

  return (
    <section id="avaliacoes" className="rv section-pad" ref={root}>
      <div className="rv__bg" aria-hidden>
        <ParallaxImg name="burger-insano" speed={14} zoom={[1.15, 1]} />
      </div>
      <div className="container rv__grid">
        <div className="rv__lead">
          <p className="kicker">{reviews.kicker}</p>
          <RevealText className="display h-lg" lines={reviews.title} accent={[1]} />
          <p className="muted rv__note">{reviews.note}</p>
        </div>

        <div className="rv__card">
          <p className="rv__plat">Avaliação no {r.platform}</p>
          <div className="rv__score">
            <span className="rv__num display">{fmt(r.score)}</span>
            <div>
              <div className="rv__stars" role="img" aria-label={`Nota ${fmt(r.score)} de 5 estrelas`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={22} fill={i < Math.round(r.score) ? 'var(--gold)' : 'none'} color="var(--gold)" />
                ))}
              </div>
              <p className="rv__count">
                <b>{r.count}</b> avaliações
              </p>
            </div>
          </div>
          <ul className="bars">
            {r.breakdown.map((b) => (
              <li key={b.label}>
                <span>{b.label}</span>
                <div className="bar">
                  <i data-v={b.value} style={{ transform: `scaleX(${b.value / 5})` }} />
                </div>
                <em>{fmt(b.value)}</em>
              </li>
            ))}
          </ul>
          <p className="rv__attn">
            <span>Bom saber</span> {delivery.note.replace('Tempo estimado no aiqfome.', `Entrega estimada em ${delivery.estimate} no aiqfome.`)}
          </p>
          <div className="rv__actions">
            <Button href={r.url} external variant="ghost" size="sm" icon={<ArrowUpRight size={16} />}>
              Ver no aiqfome
            </Button>
            <span className="muted rv__date">Consultado em {r.checkedAt}</span>
          </div>
        </div>
      </div>

      {ratings.testimonials.length > 0 && (
        <div className="container rv__quotes">
          {ratings.testimonials.map((t) => (
            <figure key={t.text}>
              <blockquote>“{t.text}”</blockquote>
              <figcaption>
                {t.author} · <a href={t.url} target="_blank" rel="noopener noreferrer">{t.platform}</a>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
