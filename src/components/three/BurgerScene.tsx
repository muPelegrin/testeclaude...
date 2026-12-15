import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { MathUtils } from 'three'
import { pointer } from '../../lib/pointer'
import { sceneProgress } from '../../lib/progress'
import { capabilities } from '../../lib/device'
import { Lights } from './Lights'
import { BlobShadow } from './SushiPieces'
import { baconTexture, pattyTexture } from './textures'

/* ---------- peças ---------- */

function lathe(points: [number, number][], seg = 64) {
  return new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), seg)
}

const BRIOCHE = '#d98a3d'

function BunBottom() {
  const geo = useMemo(() => lathe([[0, 0], [1.38, 0], [1.54, 0.07], [1.6, 0.2], [1.55, 0.32], [1.3, 0.36], [0, 0.36]]), [])
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={BRIOCHE} roughness={0.5} />
    </mesh>
  )
}

function BunTop() {
  const geo = useMemo(() => {
    const pts: [number, number][] = [[0, 1.0]]
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * (Math.PI / 2)
      pts.push([Math.sin(a) * 1.64, 0.18 + Math.cos(a) * 0.82])
    }
    pts.push([1.6, 0.06], [1.45, 0])
    pts.reverse()
    return lathe(pts as [number, number][], 72)
  }, [])
  const sesame = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const m = sesame.current
    if (!m) return
    const o = new THREE.Object3D()
    let s = 31
    const r = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646)
    for (let i = 0; i < 70; i++) {
      const th = r() * Math.PI * 2
      const ph = r() * 0.95
      const x = Math.sin(ph) * 1.62 * Math.cos(th)
      const z = Math.sin(ph) * 1.62 * Math.sin(th)
      const y = 0.18 + Math.cos(ph) * 0.8
      o.position.set(x * 0.985, y, z * 0.985)
      o.lookAt(x * 2, y + 1, z * 2)
      o.scale.set(0.07, 0.035, 0.035).multiplyScalar(0.9 + r() * 0.4)
      o.updateMatrix()
      m.setMatrixAt(i, o.matrix)
    }
    m.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial color={BRIOCHE} roughness={0.38} />
      </mesh>
      <instancedMesh ref={sesame} args={[undefined, undefined, 70]}>
        <sphereGeometry args={[1, 6, 4]} />
        <meshStandardMaterial color="#f2e6c8" roughness={0.6} />
      </instancedMesh>
    </group>
  )
}

function Patty() {
  const tex = useMemo(pattyTexture, [])
  const geo = useMemo(() => lathe([[0, 0], [1.46, 0], [1.56, 0.08], [1.57, 0.3], [1.5, 0.38], [0, 0.38]]), [])
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial map={tex} bumpMap={tex} bumpScale={2.2} roughness={0.7} />
    </mesh>
  )
}

function Cheese() {
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(2.9, 0.05, 2.9, 30, 1, 30)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      const z = p.getZ(i)
      const d = Math.max(0, Math.abs(x) + Math.abs(z) - 2.05)
      p.setY(i, p.getY(i) - d * d * 0.55 - Math.max(0, d) * 0.12)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <mesh geometry={geo} rotation={[0, Math.PI / 4, 0]} position={[0, 0.2, 0]}>
      <meshStandardMaterial color="#f7b52a" roughness={0.28} />
    </mesh>
  )
}

function Bacon() {
  const tex = useMemo(baconTexture, [])
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(2.9, 0.05, 0.5, 60, 1, 1)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + Math.sin(p.getX(i) * 4.2) * 0.07)
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <group position={[0, 0.07, 0]}>
      {[
        [-0.55, 0.25],
        [0.1, -0.2],
        [0.7, 0.45],
      ].map(([z, r], i) => (
        <mesh key={i} geometry={geo} position={[0, i * 0.03, z]} rotation={[0, r, 0]}>
          <meshStandardMaterial map={tex} roughness={0.42} />
        </mesh>
      ))}
    </group>
  )
}

function Salad() {
  const leaf = useMemo(() => {
    const g = new THREE.RingGeometry(0.01, 1.85, 96, 14)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i)
      const y = p.getY(i)
      const r = Math.hypot(x, y) / 1.85
      const a = Math.atan2(y, x)
      p.setZ(i, Math.sin(a * 10) * 0.11 * r * r + Math.sin(r * 9 + a * 3) * 0.03)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return (
    <group>
      <mesh geometry={leaf} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
        <meshStandardMaterial color="#6cb33e" roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      {[0, 1].map((i) => (
        <mesh key={i} position={[i ? 0.12 : -0.08, 0.04 + i * 0.1, i ? 0.1 : -0.05]} scale={[1, 0.6, 1]}>
          <cylinderGeometry args={[1.32, 1.32, 0.12, 48]} />
          <meshStandardMaterial color="#d6342a" roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.035, 8, 56]} />
        <meshStandardMaterial color="#a4558a" roughness={0.4} />
      </mesh>
      <mesh position={[0.1, 0.33, 0.05]} rotation={[Math.PI / 2, 0, 0.5]}>
        <torusGeometry args={[0.65, 0.032, 8, 48]} />
        <meshStandardMaterial color="#b9689c" roughness={0.4} />
      </mesh>
    </group>
  )
}

function Sauce() {
  const geo = useMemo(() => lathe([[0, 0], [1.2, 0], [1.38, 0.03], [1.4, 0.07], [1.0, 0.09], [0, 0.1]], 48), [])
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color="#8a2c18" roughness={0.18} />
    </mesh>
  )
}

/* ---------- cena ---------- */

/** índice 0 = base. Alturas montadas e posição final explodida de cada camada. */
const LAYERS = [
  { C: BunBottom, h: 0 },
  { C: Patty, h: 0.36 },
  { C: Cheese, h: 0.66 },
  { C: Bacon, h: 0.74 },
  { C: Salad, h: 0.82 },
  { C: Sauce, h: 1.14 },
  { C: BunTop, h: 1.2 },
] as const

/** Rótulo ativo (0 = topo) é publicado para o HTML por `onActive`. */
export default function BurgerScene({ onActive }: { onActive?: (i: number) => void }) {
  const rig = useRef<THREE.Group>(null)
  const layers = useRef<(THREE.Group | null)[]>([])
  const lastActive = useRef(-1)
  const { viewport, camera } = useThree()
  const tier = capabilities.tier

  useFrame((state, dt) => {
    const g = rig.current
    if (!g) return
    const p = sceneProgress.burger
    const e = MathUtils.smootherstep(MathUtils.clamp((p - 0.06) / 0.78, 0, 1), 0, 1)
    const t = state.clock.elapsedTime
    const px = capabilities.reduced ? 0 : pointer.x
    const py = capabilities.reduced ? 0 : pointer.y
    const wide = viewport.width / viewport.height > 1.1
    const fit = wide ? 1 : MathUtils.clamp(viewport.width / 6.2, 0.5, 0.9)

    g.rotation.y = MathUtils.damp(g.rotation.y, p * Math.PI * 1.4 + px * 0.3 + (capabilities.reduced ? 0 : t * 0.1), 3, dt)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.06 - py * 0.08, 3, dt)
    g.scale.setScalar(MathUtils.damp(g.scale.x, fit, 4, dt))
    g.position.x = MathUtils.damp(g.position.x, wide ? viewport.width * 0.17 : 0, 4, dt)

    camera.position.z = MathUtils.damp(camera.position.z, MathUtils.lerp(8.4, 17.5, e), 4, dt)
    const mid = MathUtils.lerp(0.9, 3.95, e)
    g.position.y = MathUtils.damp(g.position.y, -mid + (wide ? 0 : viewport.height * 0.1), 4, dt)

    // topo = índice 0 no HTML. Camada ativa percorre de cima para baixo
    const active = e < 0.12 ? -1 : Math.min(6, Math.floor(((e - 0.12) / 0.88) * 7))
    if (active !== lastActive.current) {
      lastActive.current = active
      onActive?.(active)
    }

    const gap = 0.92
    LAYERS.forEach((L, i) => {
      const m = layers.current[i]
      if (!m) return
      m.position.y = MathUtils.damp(m.position.y, L.h + e * gap * i * 1.0, 5, dt)
      m.rotation.y = MathUtils.damp(m.rotation.y, e * (i % 2 ? 0.5 : -0.4) * (i === 0 || i === 6 ? 0.3 : 1), 4, dt)
      const isActive = 6 - i === active
      m.scale.setScalar(MathUtils.damp(m.scale.x, isActive ? 1.06 : 1, 8, dt))
    })
  })

  return (
    <>
      <Lights tier={tier} />
      <group ref={rig}>
        {LAYERS.map(({ C }, i) => (
          <group key={i} ref={(el) => void (layers.current[i] = el)}>
            <C />
          </group>
        ))}
        <BlobShadow position={[0, -0.04, 0]} size={7} opacity={0.55} />
      </group>
    </>
  )
}
