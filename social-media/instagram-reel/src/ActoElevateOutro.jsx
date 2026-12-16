// ActoElevate end card: identical in the Little Loops, NOIR & BLOOM and ELEVEN22 reels. Copy it as is.
// Needs: remotion, @remotion/google-fonts (same version as remotion), and public/logo-transparent.png
// (copy from actoelevate-playbook/assets/). 1080×1920 at 30 fps; give it ~90–108 frames.
// It fades in over the previous scene in its first 12 frames.
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'
import { loadFont } from '@remotion/google-fonts/DMSans'

const sans = loadFont('normal', { weights: ['400', '500'], subsets: ['latin'] }).fontFamily
const EASE = Easing.bezier(0.22, 1, 0.36, 1)
const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1)
const ease = (f, i, o, e = EASE) => interpolate(f, i, o, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e })

export function ActoElevateOutro() {
  const f = useCurrentFrame()
  const logo = ease(f, [6, 30], [0, 1])
  const line = (at) => ({ opacity: ease(f, [at, at + 14], [0, 1]), transform: `translateY(${ease(f, [at, at + 14], [18, 0])}px)` })
  return (
    // ease-in-out fade: an expo-out fade jumps half its brightness in one frame
    <AbsoluteFill style={{ background: '#0A0A0B', opacity: ease(f, [0, 12], [0, 1], IN_OUT) }}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(38% 22% at 50% 37%, rgba(229,9,58,0.22), transparent 70%), radial-gradient(30% 18% at 55% 37%, rgba(255,255,255,0.09), transparent 70%)',
          opacity: logo,
        }}
      />
      <Img
        src={staticFile('logo-transparent.png')}
        style={{
          position: 'absolute', width: 360, left: 360, top: 660, opacity: logo,
          transform: `scale(${0.86 + 0.14 * logo})`, filter: `blur(${(1 - logo) * 14}px)`,
        }}
      />
      <div style={{ position: 'absolute', top: 1040, width: '100%', textAlign: 'center' }}>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 66, letterSpacing: '-0.01em', color: '#fff', ...line(24) }}>ActoElevate</div>
        <div style={{ marginTop: 18, fontFamily: sans, fontSize: 22, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#8C8C92', ...line(32) }}>
          Concept build
        </div>
        <div style={{ marginTop: 26, fontFamily: sans, fontSize: 30, color: '#B5B5BA', ...line(40) }}>Custom websites · systems · automation</div>
        <div style={{ marginTop: 64, display: 'flex', justifyContent: 'center', ...line(52) }}>
          <div style={{ padding: '22px 46px', borderRadius: 60, border: '2px solid #E5093A', fontFamily: sans, fontSize: 30, color: '#fff', boxShadow: '0 0 40px -6px rgba(229,9,58,0.55)' }}>
            DM us “BUILD” to start yours
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}
