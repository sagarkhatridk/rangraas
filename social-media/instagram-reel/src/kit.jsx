// Shared building blocks for the RANGRAAS reel: the site's palette and type, easing, the frame-sequence player,
// tap markers, grade, grain and the QA safe-zone overlay.
import { useEffect } from 'react'
import { AbsoluteFill, Easing, Img, interpolate, prefetch, staticFile, useCurrentFrame } from 'remotion'
import { loadFont as loadSerif } from '@remotion/google-fonts/CormorantGaramond'
import { loadFont as loadSans } from '@remotion/google-fonts/DMSans'
import { loadFont as loadDeva } from '@remotion/google-fonts/NotoSerifDevanagari'

// The site's own typefaces (rangraas/src/styles/index.css).
export const serif = loadSerif('normal', { weights: ['500'], subsets: ['latin'] }).fontFamily
loadSerif('italic', { weights: ['500'], subsets: ['latin'] })
export const sans = loadSans('normal', { weights: ['400', '500'], subsets: ['latin'] }).fontFamily
export const deva = loadDeva('normal', { weights: ['500'], subsets: ['devanagari'] }).fontFamily

// The site's palette.
export const C = {
  forest: '#17291F',
  mehndi: '#263C2E',
  ivory: '#F8F0DF',
  gold: '#B89555',
  marigold: '#E8A832',
  vermilion: '#A83D2D',
  brown: '#453128',
}
export const W = 1080
export const H = 1920

export const EXPO = Easing.bezier(0.16, 1, 0.3, 1)
export const SILK = Easing.bezier(0.22, 1, 0.36, 1) // the site's --ease-silk
export const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1)
export const ease = (f, input, output, easing = EXPO) =>
  interpolate(f, input, output, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing })
export const track = (f, keys, easing = IN_OUT) =>
  interpolate(
    f,
    keys.map((k) => k[0]),
    keys.map((k) => k[1]),
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing },
  )

// ---- captured frames ----
const pad = (i) => String(i).padStart(3, '0')
export const seqSrc = (name, i) => staticFile(`shots/${name}/${pad(i)}.jpg`)

/** Plays a captured take (one JPEG per frame), filling its container. */
export function FrameSeq({ name, count, index, style }) {
  useEffect(() => {
    const handles = Array.from({ length: count }, (_, i) => prefetch(seqSrc(name, i), { method: 'blob-url' }))
    return () => handles.forEach((h) => h.free())
  }, [name, count])
  const i = Math.max(0, Math.min(count - 1, Math.round(index)))
  return <Img src={seqSrc(name, i)} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', display: 'block', ...style }} />
}

/** Masked line reveal (text rises from behind a mask), as on the site. */
export function Reveal({ children, at = 0, dur = 22, style }) {
  const f = useCurrentFrame()
  return (
    <div style={{ overflow: 'hidden', paddingBottom: '0.08em', ...style }}>
      <div style={{ transform: `translateY(${ease(f, [at, at + dur], [110, 0])}%)` }}>{children}</div>
    </div>
  )
}

export const Fade = ({ at = 0, dur = 14, y = 0, children, style }) => {
  const f = useCurrentFrame()
  return <div style={{ opacity: ease(f, [at, at + dur], [0, 1], IN_OUT), transform: `translateY(${ease(f, [at, at + dur], [y, 0])}px)`, ...style }}>{children}</div>
}

/** Small uppercase label, like the site's .label. */
export const label = (size = 22, color = C.gold) => ({
  fontFamily: sans,
  fontWeight: 500,
  fontSize: size,
  letterSpacing: '0.32em',
  textTransform: 'uppercase',
  color,
})

/** Touch marker for phone takes: a gold ring with a ripple. taps: [{ frame, x, y }] in output px. */
export function Tap({ taps }) {
  const f = useCurrentFrame()
  return taps.map(({ frame: t, x, y }) => {
    const vis = ease(f, [t - 10, t - 4], [0, 1], IN_OUT) * ease(f, [t + 10, t + 18], [1, 0], IN_OUT)
    if (vis <= 0 && !(f >= t && f < t + 22)) return null
    const press = f >= t && f < t + 5 ? 0.78 : 1
    return (
      <div key={t} style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none' }}>
        {f >= t && f < t + 22 ? (
          <div
            style={{
              position: 'absolute',
              left: -ease(f, [t, t + 22], [20, 80]),
              top: -ease(f, [t, t + 22], [20, 80]),
              width: ease(f, [t, t + 22], [40, 160]),
              height: ease(f, [t, t + 22], [40, 160]),
              borderRadius: '50%',
              border: `3px solid ${C.marigold}`,
              opacity: ease(f, [t, t + 22], [0.95, 0]),
            }}
          />
        ) : null}
        <div
          style={{
            position: 'absolute', left: -34, top: -34, width: 68, height: 68, borderRadius: '50%', opacity: vis,
            border: `3px solid ${C.ivory}`, background: 'rgba(248,240,223,0.22)', transform: `scale(${press})`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          }}
        />
      </div>
    )
  })
}

/** Light warm grade over footage: a touch of marigold in the mids, deeper greens in the shadows, a vignette. */
export const Grade = ({ vignette = 0.42 }) => (
  <>
    <AbsoluteFill style={{ pointerEvents: 'none', background: 'rgba(232,168,50,0.07)', mixBlendMode: 'soft-light' }} />
    <AbsoluteFill style={{ pointerEvents: 'none', background: 'rgba(23,41,31,0.10)', mixBlendMode: 'multiply' }} />
    <AbsoluteFill
      style={{ pointerEvents: 'none', background: `radial-gradient(120% 85% at 50% 46%, rgba(0,0,0,0) 55%, rgba(8,16,11,${vignette}) 100%)` }}
    />
  </>
)

export function Grain({ opacity = 0.035 }) {
  const f = useCurrentFrame()
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: 'none', mixBlendMode: 'overlay' }}>
      <svg width={W} height={H}>
        <filter id="rg-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f / 2) % 12} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#rg-grain)" />
      </svg>
    </AbsoluteFill>
  )
}

/** The site's lotus mark (Ornaments.jsx), as a small gold accent. */
export const Lotus = ({ width = 60, color = C.gold, style }) => (
  <svg viewBox="0 0 60 34" width={width} height={(width * 34) / 60} fill="none" stroke={color} strokeWidth="1" style={style}>
    <path d="M30 4c6 8 6 18 0 26-6-8-6-18 0-26Z" />
    <path d="M30 30c-4-10-12-16-22-16 2 10 10 16 22 16Zm0 0c4-10 12-16 22-16-2 10-10 16-22 16Z" />
    <path d="M30 30C22 26 10 26 2 30m28 0c8-4 20-4 28 0" />
  </svg>
)

/** QA overlay: Instagram UI zones (top 220, bottom 420, right 140). */
export const SafeZones = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 220, background: 'rgba(255,0,0,0.28)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: 'rgba(255,0,0,0.28)' }} />
    <div style={{ position: 'absolute', right: 0, top: 220, bottom: 420, width: 140, background: 'rgba(255,140,0,0.28)' }} />
  </AbsoluteFill>
)
