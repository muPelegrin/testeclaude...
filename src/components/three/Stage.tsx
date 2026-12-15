import { Canvas } from '@react-three/fiber'
import type { ReactNode } from 'react'
import { capabilities } from '../../lib/device'

type Props = {
  children: ReactNode
  camera: { position: [number, number, number]; fov: number }
  /** Só renderiza quando a seção está visível. */
  active: boolean
  onLost?: () => void
}

/** Canvas WebGL com render sob demanda, DPR adaptado ao aparelho e tratamento de perda de contexto. */
export default function Stage({ children, camera, active, onLost }: Props) {
  const tier = capabilities.tier
  const reduced = capabilities.reduced
  return (
    <Canvas
      frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
      dpr={tier === 'low' ? 1 : [1, tier === 'high' ? 2 : 1.5]}
      gl={{ alpha: true, antialias: tier !== 'low', powerPreference: 'high-performance' }}
      camera={camera}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault()
          onLost?.()
        })
      }}
    >
      {children}
    </Canvas>
  )
}
