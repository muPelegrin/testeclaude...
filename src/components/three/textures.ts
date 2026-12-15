import * as THREE from 'three'

function make(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, srgb = true) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d')!, w, h)
  const t = new THREE.CanvasTexture(canvas)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.anisotropy = 4
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  return t
}

// pseudo-aleatório determinístico (mesmo visual em todas as visitas)
function rng(seed = 7) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const cache = new Map<string, THREE.CanvasTexture>()
const once = (k: string, f: () => THREE.CanvasTexture) => {
  if (!cache.has(k)) cache.set(k, f())
  return cache.get(k)!
}

/** Salmão: laranja com veios de gordura. */
export const salmonTexture = () =>
  once('salmon', () =>
    make(512, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, '#ff8b57')
      g.addColorStop(0.5, '#f4683a')
      g.addColorStop(1, '#e9552f')
      c.fillStyle = g
      c.fillRect(0, 0, w, h)
      const r = rng(11)
      c.lineCap = 'round'
      for (let i = 0; i < 9; i++) {
        const y0 = (i + 0.5) * (h / 9) + (r() - 0.5) * 14
        c.strokeStyle = `rgba(255,236,214,${0.55 + r() * 0.3})`
        c.lineWidth = 3 + r() * 7
        c.beginPath()
        c.moveTo(-10, y0 + 30)
        c.bezierCurveTo(w * 0.3, y0 - 20 + r() * 20, w * 0.6, y0 + 20 - r() * 20, w + 10, y0 - 28)
        c.stroke()
      }
    }),
  )

export const noriTexture = () =>
  once('nori', () =>
    make(256, 256, (c, w, h) => {
      c.fillStyle = '#0c1510'
      c.fillRect(0, 0, w, h)
      const r = rng(5)
      for (let i = 0; i < 1400; i++) {
        c.fillStyle = `rgba(${40 + r() * 40},${70 + r() * 50},${45 + r() * 30},${0.1 + r() * 0.25})`
        c.fillRect(r() * w, r() * h, 1 + r() * 14, 1)
      }
    }),
  )

/** Grãos de arroz (bump). `side` repete mais na lateral para não esticar os grãos. */
export const riceBump = (kind: 'side' | 'cap' = 'cap') =>
  once('rice-' + kind, () => {
    const t = make(
      256,
      256,
      (c, w, h) => {
        c.fillStyle = '#777'
        c.fillRect(0, 0, w, h)
        const r = rng(3)
        for (let i = 0; i < 900; i++) {
          const x = r() * w
          const y = r() * h
          c.save()
          c.translate(x, y)
          c.rotate(r() * Math.PI)
          c.fillStyle = r() > 0.5 ? '#fff' : '#bbb'
          c.beginPath()
          c.ellipse(0, 0, 7 + r() * 3, 3 + r() * 1.5, 0, 0, Math.PI * 2)
          c.fill()
          c.restore()
        }
      },
      false,
    )
    t.repeat.set(kind === 'side' ? 7 : 2, kind === 'side' ? 1.6 : 2)
    return t
  })

export const stoneTexture = () =>
  once('stone', () =>
    make(512, 512, (c, w, h) => {
      c.fillStyle = '#17191c'
      c.fillRect(0, 0, w, h)
      const r = rng(21)
      for (let i = 0; i < 5000; i++) {
        const v = 20 + r() * 55
        c.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.25 + r() * 0.5})`
        const s = 0.6 + r() * 1.8
        c.fillRect(r() * w, r() * h, s, s)
      }
    }),
  )

export const pattyTexture = () =>
  once('patty', () =>
    make(256, 256, (c, w, h) => {
      c.fillStyle = '#4b2a1d'
      c.fillRect(0, 0, w, h)
      const r = rng(9)
      for (let i = 0; i < 2600; i++) {
        const v = r()
        c.fillStyle = v > 0.6 ? `rgba(110,62,38,${0.5})` : `rgba(28,14,9,${0.55})`
        c.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 4)
      }
    }),
  )

export const baconTexture = () =>
  once('bacon', () =>
    make(256, 64, (c, w, h) => {
      const bands = ['#9c2a1f', '#f0c9a8', '#a8301f', '#f3d3b3', '#8f2419']
      const bh = h / bands.length
      bands.forEach((col, i) => {
        c.fillStyle = col
        c.fillRect(0, i * bh, w, bh + 1)
      })
      const r = rng(4)
      for (let i = 0; i < 500; i++) {
        c.fillStyle = `rgba(60,15,8,${r() * 0.25})`
        c.fillRect(r() * w, r() * h, 2 + r() * 8, 1)
      }
    }),
  )

/** Sombra suave redonda (plano barato, no lugar de sombras em tempo real). */
export const blobShadowTexture = () =>
  once('shadow', () =>
    make(
      128,
      128,
      (c, w, h) => {
        const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
        g.addColorStop(0, 'rgba(0,0,0,0.75)')
        g.addColorStop(0.55, 'rgba(0,0,0,0.35)')
        g.addColorStop(1, 'rgba(0,0,0,0)')
        c.fillStyle = g
        c.fillRect(0, 0, w, h)
      },
      false,
    ),
  )
