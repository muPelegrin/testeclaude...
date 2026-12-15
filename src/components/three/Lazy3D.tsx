import { Suspense, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { capabilities } from '../../lib/device'

type RenderProps = { active: boolean; onLost: () => void }

/**
 * Carrega o 3D sob demanda: o bundle do Three.js só é baixado quando a seção está perto da tela,
 * o render pausa fora da viewport e há fallback visual sem WebGL ou após perda de contexto.
 */
export function Lazy3D({
  children,
  fallback,
  rootMargin = '300px',
  eager = false,
}: {
  children: (p: RenderProps) => ReactNode
  fallback: ReactNode
  rootMargin?: string
  eager?: boolean
}) {
  const [ref, inView] = useInView<HTMLDivElement>(rootMargin)
  const [ever, setEver] = useState(false)
  const [lost, setLost] = useState(false)

  useEffect(() => {
    if (inView) setEver(true)
  }, [inView])

  // 3D do hero: espera o primeiro paint para não competir com o LCP
  useEffect(() => {
    if (!eager) return
    const id = (window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 250)))(() => setEver(true))
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id as number) : clearTimeout(id as number))
  }, [eager])

  if (!capabilities.webgl || lost) return <div className="stage-fallback">{fallback}</div>
  return (
    <div className="stage" ref={ref}>
      {ever && <Suspense fallback={null}>{children({ active: inView, onLost: () => setLost(true) })}</Suspense>}
    </div>
  )
}
