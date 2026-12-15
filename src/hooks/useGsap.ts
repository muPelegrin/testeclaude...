import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { gsap } from '../lib/gsap'
import { capabilities } from '../lib/device'

/**
 * Executa animações GSAP com escopo e limpeza automática.
 * Com `prefers-reduced-motion`, as animações não são criadas e o conteúdo permanece estático e legível.
 */
export function useGsap(
  fn: (self: gsap.Context) => void | (() => void),
  scope: RefObject<HTMLElement | null>,
  options: { allowReduced?: boolean } = {},
) {
  useLayoutEffect(() => {
    if (capabilities.reduced && !options.allowReduced) return
    let cleanup: void | (() => void)
    const ctx = gsap.context((self) => {
      cleanup = fn(self)
    }, scope)
    return () => {
      if (typeof cleanup === 'function') cleanup()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
