/** Detecção de capacidades do dispositivo, feita uma única vez. */

const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const isTouch = () => mq('(hover: none), (pointer: coarse)')

export function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    return !!gl
  } catch {
    return false
  }
}

export type Tier = 'low' | 'mid' | 'high'

/** Estima o desempenho do aparelho para reduzir qualidade 3D em hardware fraco. */
export function performanceTier(): Tier {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const cores = nav.hardwareConcurrency ?? 4
  const mem = nav.deviceMemory ?? 4
  if (nav.connection?.saveData) return 'low'
  if (cores <= 4 || mem <= 2) return 'low'
  if (isTouch() || cores <= 6 || mem <= 4) return 'mid'
  return 'high'
}

export const capabilities = {
  get reduced() {
    return prefersReducedMotion()
  },
  get touch() {
    return isTouch()
  },
  webgl: typeof document !== 'undefined' ? hasWebGL() : false,
  tier: typeof navigator !== 'undefined' ? performanceTier() : ('mid' as Tier),
}
