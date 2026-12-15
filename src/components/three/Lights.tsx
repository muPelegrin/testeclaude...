import { Environment, Lightformer } from '@react-three/drei'
import type { Tier } from '../../lib/device'

/** Iluminação de estúdio: luz quente de topo, contra-luz vermelha da marca e reflexos suaves. */
export function Lights({ tier }: { tier: Tier }) {
  return (
    <>
      <ambientLight intensity={0.55} color="#ffe9d6" />
      <directionalLight position={[4, 7, 5]} intensity={2.8} color="#ffe2c0" />
      <pointLight position={[-6, 3, -3]} intensity={90} distance={16} color="#E52D3D" />
      <pointLight position={[4, 3.5, 5]} intensity={26} distance={14} color="#ffd9a0" />
      {tier !== 'low' && (
        <Environment resolution={64} frames={1} environmentIntensity={0.55}>
          <Lightformer form="rect" intensity={2.2} position={[0, 6, -3]} scale={[12, 3, 1]} color="#fff0dc" />
          <Lightformer form="rect" intensity={1.4} position={[-6, 1, 3]} scale={[3, 6, 1]} color="#ff5a66" />
          <Lightformer form="ring" intensity={1.2} position={[5, 2, 4]} scale={4} color="#ffd9a0" />
        </Environment>
      )}
    </>
  )
}
