import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { capabilities } from '../../lib/device'

/**
 * Cursor personalizado apenas sobre elementos marcados com [data-cursor].
 * Fora dessas áreas o cursor nativo permanece. Desativado em dispositivos touch.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (capabilities.touch || capabilities.reduced) return
    const el = ring.current!
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    let shown = false

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }
    const onOver = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.('[data-cursor]') as HTMLElement | null
      if (!t) {
        if (shown) {
          shown = false
          el.className = 'cursor'
        }
        return
      }
      const kind = t.dataset.cursor || 'link'
      shown = true
      el.className = `cursor is-on is-${kind === 'link' ? 'link' : 'label'}`
      if (text.current) text.current.textContent = kind === 'link' ? '' : kind
    }
    const onLeaveDoc = () => {
      shown = false
      el.className = 'cursor'
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeaveDoc)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeaveDoc)
    }
  }, [])

  if (capabilities.touch || capabilities.reduced) return null
  return (
    <div className="cursor" ref={ring} aria-hidden>
      <span className="cursor__ring" />
      <span className="cursor__text" ref={text} />
    </div>
  )
}
