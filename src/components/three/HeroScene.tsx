import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils } from 'three'
import type { Group } from 'three'
import { pointer } from '../../lib/pointer'
import { sceneProgress } from '../../lib/progress'
import { capabilities } from '../../lib/device'
import { Lights } from './Lights'
import {
  BlobShadow,
  Biquinho,
  Chopsticks,
  Ginger,
  Nigiri,
  SalmonCube,
  Sashimi,
  StonePlate,
  Uramaki,
  Wasabi,
} from './SushiPieces'

/** Prato japonês em pedra escura que reage ao cursor e voa em direção à câmera durante a rolagem. */
export default function HeroScene() {
  const rig = useRef<Group>(null)
  const sat = useRef<Group>(null)
  const { viewport } = useThree()
  const tier = capabilities.tier

  useFrame((state, dt) => {
    const g = rig.current
    if (!g) return
    const p = sceneProgress.hero
    const wide = viewport.width / viewport.height > 1.15
    const fit = wide ? 0.68 : MathUtils.clamp(viewport.width / 6.4, 0.5, 0.9)
    const t = state.clock.elapsedTime
    const px = capabilities.reduced ? 0 : pointer.x
    const py = capabilities.reduced ? 0 : pointer.y

    const targetY = 0.25 + t * 0.12 * (capabilities.reduced ? 0 : 1) + px * 0.35 + p * Math.PI * 0.8
    g.rotation.y = MathUtils.damp(g.rotation.y, targetY, 3.2, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.32 - py * 0.14 - p * 0.55, 3.2, dt)

    const baseX = wide ? viewport.width * 0.26 : 0
    const baseY = wide ? -0.15 : 0.1
    g.position.x = MathUtils.damp(g.position.x, baseX - p * baseX * 0.8, 4, dt)
    g.position.y = MathUtils.damp(g.position.y, baseY + p * 1.4 + (capabilities.reduced ? 0 : Math.sin(t * 0.8) * 0.06), 4, dt)
    const s = MathUtils.damp(g.scale.x, fit * (1 + p * 1.15), 4, dt)
    g.scale.setScalar(s)

    if (sat.current) {
      sat.current.rotation.y = -t * 0.06 + px * 0.2
      sat.current.position.y = p * 0.8
    }
  })

  return (
    <>
      <Lights tier={tier} />
      <group ref={rig} rotation={[0.32, 0.25, 0]}>
        <StonePlate />
        <BlobShadow position={[0.1, -0.05, 0.1]} size={8} />
        {/* fileira de uramakis */}
        <Uramaki position={[-1.1, 0.34, -0.95]} rotation={[0, 0.4, 0]} />
        <Uramaki position={[0.05, 0.34, -1.2]} rotation={[0, 1.2, 0]} />
        <Uramaki position={[1.15, 0.34, -0.85]} rotation={[0, 2.1, 0]} />
        {/* nigiris */}
        <Nigiri position={[-1.15, 0.1, 0.5]} rotation={[0, 0.4, 0]} />
        <Nigiri position={[0.25, 0.1, 0.85]} rotation={[0, -0.18, 0]} />
        {/* sashimi */}
        <Sashimi position={[1.45, 0.17, 0.3]} rotation={[0, -0.55, 0.05]} />
        <Sashimi position={[1.4, 0.24, 0.42]} rotation={[0, -0.45, 0.07]} />
        <Sashimi position={[1.35, 0.31, 0.54]} rotation={[0, -0.35, 0.09]} />
        <Wasabi position={[1.75, 0.22, 1.3]} />
        <Ginger position={[1.25, 0.14, 1.5]} />
        <Chopsticks position={[-0.15, 0.3, 1.7]} rotation={[0, 0.14, 0.02]} />

        {/* satélites flutuantes: ingredientes reais do cardápio (salmão, pimenta biquinho) */}
        <group ref={sat}>
          <Float speed={1.4} rotationIntensity={0.9} floatIntensity={1.1}>
            <SalmonCube position={[-2.9, 1.7, 1.0]} rotation={[0.5, 0.4, 0.2]} />
          </Float>
          <Float speed={1.1} rotationIntensity={1.2} floatIntensity={0.9}>
            <Biquinho position={[2.7, 2.0, 0.4]} rotation={[0.4, 0, 0.6]} scale={1.3} />
          </Float>
          <Float speed={1.7} rotationIntensity={0.8} floatIntensity={1.3}>
            <SalmonCube position={[2.6, 0.5, 2.3]} rotation={[0.1, 0.9, 0.4]} scale={0.7} />
          </Float>
          {tier !== 'low' && (
            <>
              <Float speed={1.2} rotationIntensity={1} floatIntensity={1}>
                <Uramaki position={[-3.4, -0.2, -1.4]} rotation={[1.0, 0.3, 0.2]} scale={0.55} sesame={false} />
              </Float>
              <Float speed={1.5} rotationIntensity={0.7} floatIntensity={1.2}>
                <Biquinho position={[-2.2, 2.9, -1.6]} rotation={[0.2, 0, -0.5]} scale={0.9} />
              </Float>
            </>
          )}
        </group>
      </group>
    </>
  )
}
