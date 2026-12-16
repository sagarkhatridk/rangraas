import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { courtyardTexture, floorTexture, glowTexture, jaaliTexture } from './textures'

// Palette
const GREEN = '#263C2E'
const STONE = '#C9AE82'
const GOLD = '#B89555'

// Corridor layout: arch frames from the camera into the courtyard.
const FRAMES = [
  { z: 0, w: 4.6, h: 6.4, color: GREEN },
  { z: -4.2, w: 4.0, h: 5.8, color: '#3A4A36' },
  { z: -8.4, w: 3.6, h: 5.3, color: '#6E5A3E' },
  { z: -12.6, w: 3.2, h: 4.9, color: STONE },
]
const WALL_W = 16
const WALL_H = 11

/** Points of a cusped (multifoil) pointed arch opening, from bottom-left round to bottom-right. */
function archPoints(w, h, base = -0.6, lobes = 4, amp = 0.17, steps = 72) {
  const R = w * 0.78
  const hs = h - Math.sqrt(R * R - (R - w / 2) ** 2) // spring height so the apex lands at h
  const cx = -w / 2 + R
  const thetaApex = Math.acos(-(R - w / 2) / R)
  const left = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const th = Math.PI - (Math.PI - thetaApex) * t
    const cusp = amp * Math.pow(1 - Math.abs(Math.sin(Math.PI * lobes * t)), 3)
    const r = R - cusp
    left.push(new THREE.Vector2(cx + r * Math.cos(th), hs + r * Math.sin(th)))
  }
  const right = left.slice(0, -1).reverse().map((p) => new THREE.Vector2(-p.x, p.y))
  return [new THREE.Vector2(-w / 2, base), ...left, ...right, new THREE.Vector2(w / 2, base)]
}

function useArchGeometries(w, h) {
  return useMemo(() => {
    const opening = archPoints(w, h)
    const wall = new THREE.Shape()
    wall.moveTo(-WALL_W / 2, -1)
    wall.lineTo(WALL_W / 2, -1)
    wall.lineTo(WALL_W / 2, WALL_H)
    wall.lineTo(-WALL_W / 2, WALL_H)
    wall.closePath()
    wall.holes.push(new THREE.Path(opening))
    const wallGeo = new THREE.ExtrudeGeometry(wall, { depth: 0.7, bevelEnabled: false, curveSegments: 4 })

    // gold band around the opening, standing slightly proud of the wall
    const outer = archPoints(w + 0.42, h + 0.3, -0.8)
    const band = new THREE.Shape(outer)
    band.holes.push(new THREE.Path(opening))
    const bandGeo = new THREE.ExtrudeGeometry(band, { depth: 0.82, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 2 })
    bandGeo.translate(0, 0, -0.06)
    return { wallGeo, bandGeo }
  }, [w, h])
}

function Pillar({ x, h }) {
  return (
    <group position={[x, 0, 0.75]}>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.62, 0.5, 0.5]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.17, 0.2, h - 0.9, 16]} />
        <meshStandardMaterial color={STONE} roughness={0.6} />
      </mesh>
      {/* carved rings along the shaft */}
      {[0.22, 0.5, 0.78].map((k) => (
        <mesh key={k} position={[0, 0.5 + (h - 1) * k, 0]}>
          <torusGeometry args={[0.2, 0.035, 8, 20]} />
          <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, h - 0.3, 0]}>
        <cylinderGeometry args={[0.36, 0.2, 0.5, 16]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  )
}

function ArchFrame({ z, w, h, color, jaali, first }) {
  const { wallGeo, bandGeo } = useArchGeometries(w, h)
  const springH = h * 0.62
  return (
    <group position={[0, 0, z]}>
      <mesh geometry={wallGeo}>
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      <mesh geometry={bandGeo}>
        <meshStandardMaterial color={GOLD} metalness={0.75} roughness={0.32} />
      </mesh>
      <Pillar x={-w / 2 - 0.42} h={springH} />
      <Pillar x={w / 2 + 0.42} h={springH} />
      {first &&
        [-1, 1].map((s) => (
          <group key={s} position={[s * (w / 2 + 2.3), 2.6, 0.72]}>
            {/* jharokha-style jaali window on each side of the entrance */}
            <mesh>
              <planeGeometry args={[1.7, 2.6]} />
              <meshStandardMaterial color="#D9C39A" alphaMap={jaali} transparent alphaTest={0.4} side={THREE.DoubleSide} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0, -0.05]}>
              <planeGeometry args={[1.7, 2.6]} />
              <meshBasicMaterial color="#E39A3A" transparent opacity={0.55} />
            </mesh>
            <mesh position={[0, 1.45, 0.08]}>
              <boxGeometry args={[2.1, 0.18, 0.3]} />
              <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.35} />
            </mesh>
            <mesh position={[0, -1.4, 0.12]}>
              <boxGeometry args={[2.2, 0.16, 0.45]} />
              <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        ))}
    </group>
  )
}

/** Marigold garlands: a swag across each arch plus hanging strands, as one instanced mesh. */
function Garlands({ lite }) {
  const ref = useRef()
  const { positions, colors } = useMemo(() => {
    const pts = []
    const cols = []
    const pal = ['#E8A832', '#F0B840', '#D9762A', '#E8A832', '#C9562A'].map((c) => new THREE.Color(c))
    FRAMES.forEach((f, fi) => {
      if (lite && fi > 1) return
      const z = f.z + 0.95
      const top = f.h + 0.55
      const span = f.w + 1.6
      // swag in three scallops across the top of the arch
      const n = lite ? 36 : 60
      for (let i = 0; i <= n; i++) {
        const t = i / n
        const x = -span / 2 + span * t
        const sag = 0.38 * Math.abs(Math.sin(t * Math.PI * 3))
        pts.push([x, top - sag, z])
      }
      // vertical strands from the scallop points and the sides
      const strandX = [-span / 2, -span / 6, span / 6, span / 2]
      strandX.forEach((sx, si) => {
        const len = si === 0 || si === 3 ? 2.6 : 1.1
        const count = Math.round(len / 0.13)
        for (let k = 1; k <= count; k++) pts.push([sx, top - k * 0.13, z])
      })
    })
    return { positions: pts, colors: pts.map((_, i) => pal[(i * 7) % pal.length]) }
  }, [lite])

  useEffect(() => {
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    positions.forEach((p, i) => {
      q.setFromEuler(new THREE.Euler(i, i * 0.7, 0))
      const s = 0.9 + ((i * 13) % 5) * 0.05
      m.compose(new THREE.Vector3(...p), q, new THREE.Vector3(s, s, s))
      ref.current.setMatrixAt(i, m)
      ref.current.setColorAt(i, colors[i])
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [positions, colors])

  return (
    <instancedMesh ref={ref} args={[null, null, positions.length]}>
      <icosahedronGeometry args={[0.085, 1]} />
      <meshStandardMaterial roughness={0.75} flatShading />
    </instancedMesh>
  )
}

function Diya({ position, glow, phase }) {
  const flame = useRef()
  const halo = useRef()
  const profile = useMemo(
    () => [
      [0, 0],
      [0.16, 0.02],
      [0.24, 0.08],
      [0.26, 0.14],
      [0.22, 0.15],
      [0.12, 0.1],
      [0.05, 0.12],
      [0.04, 0.3],
      [0.14, 0.34],
      [0.0, 0.36],
    ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  )
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 9 + phase
    const k = 1 + Math.sin(t) * 0.08 + Math.sin(t * 2.3) * 0.05
    flame.current.scale.set(1, k, 1)
    halo.current.material.opacity = 0.75 + Math.sin(t * 1.3) * 0.12
  })
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}>
        <latheGeometry args={[profile, 20]} />
        <meshStandardMaterial color="#C99A4A" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh ref={flame} position={[0, 0.5, 0]}>
        <coneGeometry args={[0.045, 0.2, 10]} />
        <meshBasicMaterial color="#FFE2A0" />
      </mesh>
      <sprite ref={halo} position={[0, 0.52, 0]} scale={[0.9, 0.9, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  )
}

/** Petals drifting down through the scene. */
function Petals({ count }) {
  const ref = useRef()
  const geo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.quadraticCurveTo(0.07, 0.07, 0, 0.16)
    s.quadraticCurveTo(-0.07, 0.07, 0, 0)
    return new THREE.ShapeGeometry(s, 6)
  }, [])
  const data = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (Math.random() - 0.5) * 9,
        y: Math.random() * 7,
        z: 2 - Math.random() * 12,
        speed: 0.18 + Math.random() * 0.22,
        spin: (Math.random() - 0.5) * 2,
        sway: Math.random() * Math.PI * 2,
        color: new THREE.Color(i % 3 === 0 ? '#B8322A' : i % 3 === 1 ? '#E8A832' : '#E07A2E'),
      })),
    [count],
  )
  useEffect(() => {
    data.forEach((d, i) => ref.current.setColorAt(i, d.color))
    ref.current.instanceColor.needsUpdate = true
  }, [data])
  const m = useMemo(() => new THREE.Object3D(), [])
  useFrame((_, dt) => {
    const step = Math.min(dt, 0.05)
    data.forEach((d, i) => {
      d.y -= d.speed * step
      d.sway += step
      if (d.y < -0.2) d.y = 7
      m.position.set(d.x + Math.sin(d.sway) * 0.4, d.y, d.z)
      m.rotation.set(d.sway * d.spin, d.sway * 0.7, d.sway * d.spin * 0.5)
      m.updateMatrix()
      ref.current.setMatrixAt(i, m.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[geo, null, count]}>
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.6} />
    </instancedMesh>
  )
}

/** Camera: follows the pointer a little, and dollies through the arches as the hero is scrolled. */
function Rig({ progress, pointer }) {
  const { camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const p = progress.current
    const k = 1 - Math.pow(0.001, Math.min(dt, 0.05))
    const tx = pointer.current.x * 0.7
    const ty = 2.1 + pointer.current.y * 0.35 - p * 0.3
    const tz = 9.5 - p * 9.2
    camera.position.x += (tx - camera.position.x) * k
    camera.position.y += (ty - camera.position.y) * k
    camera.position.z += (tz - camera.position.z) * k
    look.set(pointer.current.x * 0.25, 2.6 - p * 0.2, -14)
    camera.lookAt(look)
  })
  return null
}

function Lights({ pointer }) {
  const key = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    key.current.intensity = 26 + Math.sin(t * 7) * 1.5 + Math.sin(t * 13) * 1
    key.current.position.x = pointer.current.x * 1.2
  })
  return (
    <>
      <ambientLight intensity={0.35} color="#F3D9A8" />
      <hemisphereLight args={['#F8E2B0', '#17291F', 0.5]} />
      <pointLight ref={key} position={[0, 2.2, 3.5]} intensity={26} distance={16} decay={1.6} color="#FFB55A" />
      <pointLight position={[0, 3, -11]} intensity={30} distance={14} decay={1.5} color="#FFC46E" />
      <directionalLight position={[3, 8, 6]} intensity={0.6} color="#FFE7BF" />
    </>
  )
}

function World({ progress, pointer, lite }) {
  const tex = useMemo(() => ({ glow: glowTexture(), jaali: jaaliTexture(), floor: floorTexture(), court: courtyardTexture() }), [])
  useEffect(() => () => Object.values(tex).forEach((t) => t.dispose()), [tex])
  return (
    <>
      <color attach="background" args={['#17291F']} />
      <fog attach="fog" args={['#17291F', 12, 34]} />
      <Lights pointer={pointer} />
      <Rig progress={progress} pointer={pointer} />
      {FRAMES.map((f, i) => (
        <ArchFrame key={i} {...f} jaali={tex.jaali} first={i === 0} />
      ))}
      {/* floor with the rangoli centred under the first arch */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -4]}>
        <planeGeometry args={[16, 26]} />
        <meshStandardMaterial map={tex.floor} roughness={0.32} metalness={0.15} />
      </mesh>
      {/* the sunlit courtyard beyond the last arch */}
      <mesh position={[0, 3.4, -16]}>
        <planeGeometry args={[14, 9]} />
        <meshBasicMaterial map={tex.court} toneMapped={false} fog={false} />
      </mesh>
      <sprite position={[0, 2.6, -15]} scale={[9, 9, 1]}>
        <spriteMaterial map={tex.glow} transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </sprite>
      <Garlands lite={lite} />
      {FRAMES.slice(0, lite ? 2 : 4).flatMap((f, i) =>
        [-1, 1].map((s) => <Diya key={`${i}${s}`} position={[s * (f.w / 2 + 0.42), 0.52, f.z + 0.75]} glow={tex.glow} phase={i * 2 + s} />),
      )}
      {/* a row of diyas on the floor leading in */}
      {[-1, 1].flatMap((s) =>
        [2.2, 4, 5.8].map((z, i) => <Diya key={`row${s}${i}`} position={[s * 1.6, 0, z]} glow={tex.glow} phase={i + s * 3} />),
      )}
      <Petals count={lite ? 28 : 70} />
    </>
  )
}

/**
 * The hero's 3D haveli entrance. `progress` (0–1) and `pointer` (-1..1) are refs fed by the hero section.
 * `active` pauses rendering when the hero is off screen.
 */
export default function HaveliScene({ progress, pointer, active, lite, onReady }) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, powerPreference: 'high-performance', alpha: false }}
      camera={{ fov: lite ? 58 : 44, position: [0, 2.1, 9.5], near: 0.1, far: 60 }}
      frameloop={active ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()))
      }}
    >
      <World progress={progress} pointer={pointer} lite={lite} />
    </Canvas>
  )
}
