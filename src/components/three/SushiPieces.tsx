import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import { blobShadowTexture, noriTexture, riceBump, salmonTexture, stoneTexture } from './textures'

type P = { position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }

const RICE = '#f3efe6'

/** Gergelim distribuído na lateral/borda do rolinho. */
function Sesame({ count = 46, radius = 0.5, height = 0.46 }: { count?: number; radius?: number; height?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    const o = new THREE.Object3D()
    let s = 13
    const r = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646)
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2
      const onTop = r() > 0.55
      const rad = onTop ? 0.34 + r() * 0.16 : radius
      o.position.set(Math.cos(a) * rad, onTop ? height / 2 + 0.005 : (r() - 0.5) * height * 0.9, Math.sin(a) * rad)
      o.rotation.set(r() * 3, r() * 3, r() * 3)
      o.scale.set(1, 0.45, 0.62).multiplyScalar(0.03 + r() * 0.012)
      o.updateMatrix()
      m.setMatrixAt(i, o.matrix)
    }
    m.instanceMatrix.needsUpdate = true
  }, [count, radius, height])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 4]} />
      <meshStandardMaterial color="#efe3c4" roughness={0.6} />
    </instancedMesh>
  )
}

/** Uramaki / joy visto de cima: arroz por fora, nori, recheio de salmão, pepino e cream cheese. */
export function Uramaki({ position, rotation, scale = 1, sesame = true }: P & { sesame?: boolean }) {
  const bump = useMemo(() => riceBump('cap'), [])
  const side = useMemo(() => riceBump('side'), [])
  const nori = useMemo(noriTexture, [])
  const salmon = useMemo(salmonTexture, [])
  const h = 0.46
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, h, 48]} />
        <meshStandardMaterial attach="material-0" color={RICE} roughness={0.6} bumpMap={side} bumpScale={0.5} />
        <meshStandardMaterial attach="material-1" color={RICE} roughness={0.55} bumpMap={bump} bumpScale={0.7} />
        <meshStandardMaterial attach="material-2" color={RICE} roughness={0.55} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.33, 0.33, h + 0.004, 40]} />
        <meshStandardMaterial map={nori} roughness={0.35} metalness={0.05} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, h + 0.006, 40]} />
        <meshStandardMaterial color={RICE} roughness={0.55} bumpMap={bump} bumpScale={0.7} />
      </mesh>
      <mesh position={[-0.02, 0, 0.0]}>
        <cylinderGeometry args={[0.15, 0.15, h + 0.01, 28]} />
        <meshStandardMaterial map={salmon} roughness={0.3} />
      </mesh>
      <mesh position={[-0.17, 0, 0.1]}>
        <cylinderGeometry args={[0.06, 0.06, h + 0.012, 16]} />
        <meshStandardMaterial color="#9ccb68" roughness={0.4} />
      </mesh>
      <mesh position={[0.14, 0, -0.1]}>
        <cylinderGeometry args={[0.06, 0.06, h + 0.012, 16]} />
        <meshStandardMaterial color="#fff3d6" roughness={0.5} />
      </mesh>
      {sesame && <Sesame />}
    </group>
  )
}

/** Nigiri de salmão com tira de nori. */
export function Nigiri({ position, rotation, scale = 1 }: P) {
  const bump = useMemo(() => riceBump('cap'), [])
  const salmon = useMemo(salmonTexture, [])
  const nori = useMemo(noriTexture, [])
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <RoundedBox args={[1.05, 0.36, 0.52]} radius={0.15} smoothness={4} position={[0, 0.18, 0]}>
        <meshStandardMaterial color={RICE} roughness={0.55} bumpMap={bump} bumpScale={0.6} />
      </RoundedBox>
      <RoundedBox args={[1.22, 0.14, 0.64]} radius={0.06} smoothness={4} position={[0, 0.43, 0]} rotation={[0, 0, 0.02]}>
        <meshStandardMaterial map={salmon} roughness={0.22} metalness={0.02} />
      </RoundedBox>
      <RoundedBox args={[0.13, 0.62, 0.68]} radius={0.015} smoothness={2} position={[0.02, 0.31, 0]}>
        <meshStandardMaterial map={nori} roughness={0.4} />
      </RoundedBox>
    </group>
  )
}

/** Fatia de sashimi apoiada. */
export function Sashimi({ position, rotation, scale = 1 }: P) {
  const salmon = useMemo(salmonTexture, [])
  return (
    <RoundedBox args={[0.95, 0.09, 0.44]} radius={0.04} smoothness={3} position={position} rotation={rotation} scale={scale}>
      <meshStandardMaterial map={salmon} roughness={0.18} />
    </RoundedBox>
  )
}

export function Chopsticks({ position, rotation, scale = 1 }: P) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {[-0.085, 0.085].map((z, i) => (
        <group key={i} position={[0, 0, z]} rotation={[0, i ? -0.025 : 0.02, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.024, 3.4, 16]} />
            <meshStandardMaterial color="#c79a5d" roughness={0.5} />
          </mesh>
          <mesh position={[1.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.0415, 0.0415, 0.6, 16]} />
            <meshStandardMaterial color="#a7192c" roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function Wasabi({ position, scale = 1 }: P) {
  return (
    <mesh position={position} scale={[0.3 * scale, 0.19 * scale, 0.25 * scale]}>
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial color="#86b73f" roughness={0.45} flatShading />
    </mesh>
  )
}

export function Ginger({ position, scale = 1 }: P) {
  return (
    <group position={position} scale={scale}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 0.08 - 0.08, i * 0.045, (i % 2) * 0.05]} rotation={[Math.PI / 2 + i * 0.2, 0, i * 0.7]}>
          <torusGeometry args={[0.13, 0.045, 10, 22]} />
          <meshStandardMaterial color="#f0a0a6" roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

/** Pimenta biquinho (ingrediente do Joy Resenha) para flutuar ao redor. */
export function Biquinho({ position, rotation, scale = 1 }: P) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.15, 20, 16]} />
        <meshStandardMaterial color="#e5242f" roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[0, 0, 0.25]}>
        <cylinderGeometry args={[0.014, 0.02, 0.1, 8]} />
        <meshStandardMaterial color="#3c7a2a" roughness={0.6} />
      </mesh>
    </group>
  )
}

export function SalmonCube({ position, rotation, scale = 1 }: P) {
  const salmon = useMemo(salmonTexture, [])
  return (
    <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.05} smoothness={3} position={position} rotation={rotation} scale={scale}>
      <meshStandardMaterial map={salmon} roughness={0.2} />
    </RoundedBox>
  )
}

/** Louça de pedra escura, como as usadas no restaurante. */
export function StonePlate({ radius = 2.7, position }: { radius?: number; position?: [number, number, number] }) {
  const tex = useMemo(stoneTexture, [])
  const geo = useMemo(() => {
    const k = radius / 2.7
    const pts = [
      [0, 0],
      [2.3, 0],
      [2.62, 0.06],
      [2.72, 0.2],
      [2.66, 0.26],
      [2.54, 0.21],
      [2.36, 0.13],
      [0, 0.11],
    ].map(([x, y]) => new THREE.Vector2(x * k, y * k))
    return new THREE.LatheGeometry(pts, 96)
  }, [radius])
  return (
    <mesh geometry={geo} position={position}>
      <meshStandardMaterial map={tex} color="#3a3d43" roughness={0.3} metalness={0.3} />
    </mesh>
  )
}

export function BlobShadow({ position, size = 7, opacity = 0.7 }: { position?: [number, number, number]; size?: number; opacity?: number }) {
  const tex = useMemo(blobShadowTexture, [])
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  )
}
