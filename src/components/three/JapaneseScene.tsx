import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils } from 'three'
import type { Group } from 'three'
import { pointer } from '../../lib/pointer'
import { sceneProgress } from '../../lib/progress'
import { capabilities } from '../../lib/device'
import { Lights } from './Lights'
import { Biquinho, Chopsticks, Nigiri, SalmonCube, Uramaki } from './SushiPieces'

/**
 * Peças flutuando sobre a fotografia de fundo: giram e se aproximam conforme o scroll.
 * Sem prato para deixar a foto real aparecer por trás.
 */
export default function JapaneseScene() {
  const rig = useRef<Group>(null)
  const { viewport } = useThree()
  const tier = capabilities.tier

  useFrame((state, dt) => {
    const g = rig.current
    if (!g) return
    const p = sceneProgress.japanese
    const t = state.clock.elapsedTime
    const px = capabilities.reduced ? 0 : pointer.x
    const py = capabilities.reduced ? 0 : pointer.y
    const wide = viewport.width / viewport.height > 1.1
    const fit = wide ? MathUtils.clamp(viewport.width / 11, 0.6, 1.05) : MathUtils.clamp(viewport.width / 6.2, 0.55, 0.9)
    g.rotation.y = MathUtils.damp(g.rotation.y, p * Math.PI * 2.2 + px * 0.3 + (capabilities.reduced ? 0 : t * 0.06), 3, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.55 - p * 0.35 - py * 0.1, 3, dt)
    g.scale.setScalar(MathUtils.damp(g.scale.x, fit * (0.85 + Math.sin(p * Math.PI) * 0.35), 3, dt))
    g.position.x = MathUtils.damp(g.position.x, wide ? viewport.width * 0.22 : 0, 4, dt)
    g.position.y = MathUtils.damp(g.position.y, wide ? 0 : viewport.height * 0.06, 4, dt)
  })

  return (
    <>
      <Lights tier={tier} />
      <group ref={rig} rotation={[0.55, 0, 0]}>
        <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
          <Uramaki position={[-0.9, 0.3, -0.1]} scale={1.7} rotation={[0, 0.3, 0]} />
        </Float>
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
          <Uramaki position={[1.5, 0.9, -1.0]} scale={1.25} rotation={[0.3, 1.4, 0]} />
        </Float>
        <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.7}>
          <Nigiri position={[-0.1, -1.1, 1.3]} scale={1.35} rotation={[0, 0.35, 0]} />
        </Float>
        <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.5}>
          <Chopsticks position={[0.9, 1.9, 1.2]} rotation={[0.2, -0.5, 0.45]} scale={0.9} />
        </Float>
        <Float speed={1.4} rotationIntensity={1} floatIntensity={1}>
          <SalmonCube position={[2.6, -0.6, 1.4]} rotation={[0.3, 0.6, 0.2]} scale={0.9} />
        </Float>
        <Float speed={1.6} rotationIntensity={1} floatIntensity={1}>
          <Biquinho position={[-2.5, 1.7, 0.8]} scale={1.5} />
        </Float>
        {tier !== 'low' && (
          <Float speed={1.8} rotationIntensity={1} floatIntensity={1.2}>
            <Biquinho position={[2.3, 2.3, 0.4]} rotation={[0.3, 0, 0.5]} scale={1.1} />
          </Float>
        )}
      </group>
    </>
  )
}
