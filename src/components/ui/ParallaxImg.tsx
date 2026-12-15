import { useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useGsap } from '../../hooks/useGsap'
import { altOf, img } from '../../data/images'

type Props = {
  name: string
  /** Deslocamento vertical (em % da altura do quadro) ao longo da rolagem. */
  speed?: number
  /** Zoom ao longo da rolagem: [início, fim]. */
  zoom?: [number, number]
  className?: string
  position?: string
  eager?: boolean
  cursor?: string
  alt?: string
}

/** Quadro com imagem real em camada independente: move e dá zoom em velocidade própria. */
export function ParallaxImg({ name, speed = 10, zoom = [1.08, 1.0], className = '', position = '50% 50%', eager, cursor, alt }: Props) {
  const frame = useRef<HTMLDivElement>(null)
  const pic = useRef<HTMLImageElement>(null)

  useGsap(() => {
    gsap.fromTo(
      pic.current,
      { y: () => -frame.current!.offsetHeight * (speed / 100), scale: zoom[0] },
      {
        y: () => frame.current!.offsetHeight * (speed / 100),
        scale: zoom[1],
        ease: 'none',
        scrollTrigger: {
          trigger: frame.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      },
    )
  }, frame)

  return (
    <div className={`pimg ${className}`} ref={frame} data-cursor={cursor}>
      <img
        ref={pic}
        src={img(name)}
        alt={alt ?? altOf(name)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: position, height: `${100 + speed * 2}%`, top: `${-speed}%` }}
        onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
      />
    </div>
  )
}
