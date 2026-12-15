import { useRef } from 'react'
import type { ReactNode, MouseEvent } from 'react'
import { gsap } from '../../lib/gsap'
import { capabilities } from '../../lib/device'

type Props = {
  children: ReactNode
  href?: string
  onClick?: (e: MouseEvent) => void
  variant?: 'primary' | 'ghost' | 'light'
  icon?: ReactNode
  size?: 'md' | 'lg' | 'sm'
  external?: boolean
  cursor?: string
  className?: string
  ariaLabel?: string
}

/** Botão com efeito magnético discreto, preenchimento no hover e feedback de clique. */
export function Button({ children, href, onClick, variant = 'primary', icon, size = 'md', external, cursor, className = '', ariaLabel }: Props) {
  const el = useRef<HTMLAnchorElement & HTMLButtonElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const magnetic = !capabilities.touch && !capabilities.reduced

  const move = (e: React.PointerEvent) => {
    if (!magnetic || !el.current) return
    const r = el.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    gsap.to(el.current, { x: dx * 0.22, y: dy * 0.32, duration: 0.4, overwrite: 'auto' })
    gsap.to(label.current, { x: dx * 0.1, y: dy * 0.14, duration: 0.4, overwrite: 'auto' })
  }
  const leave = () => {
    if (!magnetic) return
    gsap.to([el.current, label.current], { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.4)', overwrite: 'auto' })
  }
  const press = () => {
    if (capabilities.reduced || !el.current) return
    gsap.fromTo(el.current, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
  }

  const cls = `btn btn--${variant} btn--${size} ${className}`
  const inner = (
    <>
      <span className="btn__fill" aria-hidden />
      <span className="btn__label" ref={label}>
        {children}
        {icon && <span className="btn__icon">{icon}</span>}
      </span>
    </>
  )
  const common = {
    ref: el as never,
    className: cls,
    onPointerMove: move,
    onPointerLeave: leave,
    onPointerDown: press,
    'data-cursor': cursor ?? 'link',
    'aria-label': ariaLabel,
  }
  if (href) {
    return (
      <a {...common} href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    )
  }
  return (
    <button {...common} type="button" onClick={onClick}>
      {inner}
    </button>
  )
}
