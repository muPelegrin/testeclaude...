import { useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useGsap } from '../../hooks/useGsap'

/** Barra de progresso de leitura no topo da página. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useGsap(() => {
    gsap.set(bar.current, { scaleX: 0 })
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
    })
  }, bar)
  return (
    <div className="progress" aria-hidden>
      <div className="progress__bar" ref={bar} />
    </div>
  )
}
