// Canvas-drawn textures for the haveli scene: no image files to download, so the scene appears quickly.
import * as THREE from 'three'

const canvas = (w, h = w) => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

/** Soft round glow for diya flames and the courtyard light. */
export function glowTexture() {
  const [c, g] = canvas(128)
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(255,236,190,1)')
  grad.addColorStop(0.25, 'rgba(255,190,90,.65)')
  grad.addColorStop(1, 'rgba(255,140,40,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** A jaali lattice: white where the stone is, black where light passes. Used as an alpha map. */
export function jaaliTexture() {
  const [c, g] = canvas(256)
  g.fillStyle = '#fff'
  g.fillRect(0, 0, 256, 256)
  g.fillStyle = '#000'
  const cell = 32
  for (let y = 0; y < 256; y += cell) {
    for (let x = 0; x < 256; x += cell) {
      // eight-pointed star opening in each cell
      g.save()
      g.translate(x + cell / 2, y + cell / 2)
      for (let k = 0; k < 2; k++) {
        g.rotate(Math.PI / 4)
        g.fillRect(-8, -8, 16, 16)
      }
      g.restore()
      g.beginPath()
      g.arc(x, y, 4, 0, Math.PI * 2)
      g.fill()
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/** Dark polished floor with a marigold-and-gold rangoli mandala in the middle. */
export function floorTexture() {
  const [c, g] = canvas(1024)
  g.fillStyle = '#1B2E23'
  g.fillRect(0, 0, 1024, 1024)
  // marble tiles
  g.strokeStyle = 'rgba(184,149,85,.18)'
  g.lineWidth = 2
  for (let i = 0; i <= 1024; i += 128) {
    g.beginPath()
    g.moveTo(i, 0)
    g.lineTo(i, 1024)
    g.moveTo(0, i)
    g.lineTo(1024, i)
    g.stroke()
  }
  g.translate(512, 512)
  const ring = (n, r1, r2, color, w) => {
    g.fillStyle = color
    for (let i = 0; i < n; i++) {
      g.save()
      g.rotate((i / n) * Math.PI * 2)
      g.beginPath()
      g.moveTo(0, -r1)
      g.quadraticCurveTo(w, -(r1 + r2) / 2, 0, -r2)
      g.quadraticCurveTo(-w, -(r1 + r2) / 2, 0, -r1)
      g.fill()
      g.restore()
    }
  }
  const circle = (r, color, lw = 4) => {
    g.strokeStyle = color
    g.lineWidth = lw
    g.beginPath()
    g.arc(0, 0, r, 0, Math.PI * 2)
    g.stroke()
  }
  ring(24, 330, 420, '#C9662A', 34)
  ring(24, 300, 400, '#E8A832', 22)
  circle(296, '#B89555', 6)
  ring(16, 200, 290, '#A83D2D', 30)
  ring(16, 210, 280, '#E8A832', 16)
  circle(196, '#B89555', 5)
  ring(12, 90, 190, '#E8A832', 30)
  ring(12, 110, 180, '#F2D08A', 12)
  circle(86, '#B89555', 5)
  ring(8, 20, 82, '#A83D2D', 24)
  g.fillStyle = '#E8A832'
  g.beginPath()
  g.arc(0, 0, 18, 0, Math.PI * 2)
  g.fill()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

/** Warm courtyard light seen through the last arch. */
export function courtyardTexture() {
  const [c, g] = canvas(512)
  const grad = g.createLinearGradient(0, 0, 0, 512)
  grad.addColorStop(0, '#F3C46A')
  grad.addColorStop(0.55, '#E39A3A')
  grad.addColorStop(1, '#8A4A20')
  g.fillStyle = grad
  g.fillRect(0, 0, 512, 512)
  const r = g.createRadialGradient(256, 300, 10, 256, 300, 300)
  r.addColorStop(0, 'rgba(255,245,215,.95)')
  r.addColorStop(1, 'rgba(255,245,215,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 512, 512)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}
