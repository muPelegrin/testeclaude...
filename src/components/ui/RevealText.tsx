import { useRef } from 'react'
import type { ElementType } from 'react'
import { gsap } from '../../lib/gsap'
import { useGsap } from '../../hooks/useGsap'

type Props = {
  lines: string[]
  as?: ElementType
  className?: string
  /** Se true, anima ao carregar (hero). Caso contrário, ao entrar na tela. */
  immediate?: boolean
  delay?: number
  /** Linhas que recebem a cor de destaque (índices). */
  accent?: number[]
}

/** Título dividido em linhas máscara e caracteres que sobem progressivamente. */
export function RevealText({ lines, as: Tag = 'h2', className = '', immediate, delay = 0, accent = [] }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGsap(() => {
    const chars = ref.current!.querySelectorAll('.ch')
    gsap.from(chars, {
      yPercent: 115,
      rotate: 6,
      opacity: 0,
      duration: 1.05,
      ease: 'expo.out',
      stagger: 0.022,
      delay,
      ...(immediate
        ? {}
        : { scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true } }),
    })
  }, ref)

  return (
    <Tag ref={ref} className={`reveal ${className}`} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span className={`reveal__line ${accent.includes(i) ? 'is-accent' : ''}`} key={i} aria-hidden>
          {line.split(' ').map((w, wi) => (
            <span className="reveal__word" key={wi}>
              {[...w].map((c, ci) => (
                <span className="ch" key={ci}>
                  {c}
                </span>
              ))}
              {' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
