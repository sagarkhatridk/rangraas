// RANGRAAS reel: a cinematic walk through the live concept site, every shot a frame-by-frame capture of the real
// site (capture.mjs). 1080×1920, 30 fps, scenes on a 100 BPM grid overlapping by one beat (timing.json). Silent:
// music is added in Instagram.
//
// hook (3D haveli + line) → entrance (real intro, arch wipe) → story → mandala → bridal → gallery (taps) →
// process (desktop window) → end card (the site's own intro mandala) → ActoElevate outro (unchanged template).
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion'
import meta from '../public/shots/meta.json'
import timingJson from '../timing.json'
import { computeTiming } from '../timing.js'
import { ActoElevateOutro } from './ActoElevateOutro'
import { C, deva, ease, Fade, FrameSeq, Grade, Grain, IN_OUT, label, Lotus, Reveal, SafeZones, sans, serif, SILK, Tap } from './kit'

export const TIMING = computeTiming(timingJson)
export const REEL_DURATION = TIMING.total
const S = TIMING.scenes

/** Play a take. By default the whole take is fitted to the scene (a few % faster or slower, invisible). */
function Take({ name, from = 0, to, scene, hold = [], map }) {
  const f = useCurrentFrame()
  const n = meta[name].frames
  const end = to ?? n - 1
  // map: optional [[sceneFrame, takeFrame], ...] time-remap (e.g. to pass a slow page transition faster)
  let index = Math.round(
    map ? interpolate(f, map.map((k) => k[0]), map.map((k) => k[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : from + (f * (end - from)) / Math.max(1, S[scene].dur - 1),
  )
  while (hold.includes(index)) index-- // show the previous frame instead (see Gallery)
  return <FrameSeq name={name} count={n} index={index} />
}

/** Cross-fade a scene in over the previous one (ease-in-out: no one-frame jump in brightness). */
function Enter({ children, style }) {
  const f = useCurrentFrame()
  return <AbsoluteFill style={{ opacity: ease(f, [0, 12], [0, 1], IN_OUT), ...style }}>{children}</AbsoluteFill>
}

/** A slow push-in over the whole scene (camera move), 1 → `to`. */
function Push({ scene, to = 1.04, origin = '50% 50%', children }) {
  const f = useCurrentFrame()
  return <AbsoluteFill style={{ transform: `scale(${ease(f, [0, S[scene].dur], [1, to], (t) => t)})`, transformOrigin: origin }}>{children}</AbsoluteFill>
}

// 1 — Hook: the full-quality 3D haveli, already moving, and the brand's line
function Hook() {
  const f = useCurrentFrame()
  return (
    <AbsoluteFill style={{ background: C.forest }}>
      <Push scene="hook" to={1.07} origin="50% 42%">
        <Take name="hook" scene="hook" from={14} to={104} />
      </Push>
      <Grade vignette={0.5} />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(14,26,19,0.55) 0%, rgba(14,26,19,0) 24%, rgba(14,26,19,0) 42%, rgba(14,26,19,0.72) 64%, rgba(14,26,19,0.88) 100%)',
        }}
      />
      <div style={{ position: 'absolute', top: 300, width: '100%', textAlign: 'center', ...label(22, 'rgba(248,240,223,0.7)'), opacity: ease(f, [2, 16], [0, 1], IN_OUT) }}>
        ActoElevate · Concept build
      </div>
      <div style={{ position: 'absolute', top: 1010, width: '100%', textAlign: 'center' }}>
        <Reveal at={2} dur={20}>
          <div style={{ fontFamily: deva, fontWeight: 500, fontSize: 62, color: C.marigold, lineHeight: 1.25 }}>हर हाथ में एक कहानी</div>
        </Reveal>
        <div style={{ marginTop: 22 }}>
          {[
            [['Every', 12], ['hand', 17]],
            [['tells a', 24], ['story.', 30, true]],
          ].map((line, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'center', gap: 30 }}>
              {line.map(([w, at, accent]) => (
                <Reveal key={w} at={at} dur={22}>
                  <span
                    style={{
                      fontFamily: serif, fontWeight: 500, fontSize: 136, lineHeight: 1.02, letterSpacing: '-0.01em',
                      fontStyle: accent ? 'italic' : 'normal', color: accent ? C.marigold : C.ivory,
                    }}
                  >
                    {w}
                  </span>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 34, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: ease(f, [40, 56], [0, 1], IN_OUT) }}>
          <div style={{ height: 1, width: ease(f, [40, 66], [0, 150], SILK), background: C.gold }} />
          <Lotus width={56} />
          <div style={{ height: 1, width: ease(f, [40, 66], [0, 150], SILK), background: C.gold }} />
        </div>
      </div>
    </AbsoluteFill>
  )
}

// 2 — Entrance: the real first visit, revealed through the site's cusped arch. Loader → panels part →
// headline rises → the 3D fades in behind it (started by a pointer move, as for a real visitor).
const ARCH = 'M0 140V52C0 30 14 22 26 17c6-2.5 9-6.5 11-10.5 2.5 2 5.5 2.2 8 .5C47.5 5 49 2.5 50 0c1 2.5 2.5 5 5 7 2.5 1.7 5.5 1.5 8-.5 2 4 5 8 11 10.5C86 22 100 30 100 52v88z'
function Entrance() {
  const f = useCurrentFrame()
  const w = ease(f, [0, 22], [240, 3400], IN_OUT)
  const h = w * 1.4
  const cy = 1010
  const left = 540 - w / 2
  const top = cy - h * 0.5
  const mask = {
    WebkitMaskImage: `url(${staticFile('arch-mask.svg')})`,
    maskImage: `url(${staticFile('arch-mask.svg')})`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskSize: `${w}px ${h}px`,
    maskSize: `${w}px ${h}px`,
    WebkitMaskPosition: `${left}px ${top}px`,
    maskPosition: `${left}px ${top}px`,
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={f < 24 ? mask : undefined}>
        <AbsoluteFill style={{ background: C.forest }}>
          {/* shifted up 300 px: the hero headline sits low in the window and must clear Instagram's bottom UI */}
          <AbsoluteFill style={{ transform: 'translateY(-300px)' }}>
            <Push scene="entrance" to={1.035} origin="50% 70%">
              {/* loader and parting panels play under the arch wipe; photo hero and headline pass at ~2x;
                  the 3D (fully in by take frame 120) gets the rest of the scene */}
              <Take name="entrance" scene="entrance" map={[[0, 50], [22, 84], [40, 120], [S.entrance.dur - 1, 159]]} />
            </Push>
          </AbsoluteFill>
          <Grade />
        </AbsoluteFill>
      </AbsoluteFill>
      {f < 24 ? (
        <svg
          width={w}
          height={h}
          viewBox="0 0 100 140"
          preserveAspectRatio="none"
          style={{ position: 'absolute', left, top, overflow: 'visible', opacity: ease(f, [14, 22], [1, 0], IN_OUT) }}
        >
          <path d={ARCH} fill="none" stroke={C.gold} strokeWidth={3} vectorEffect="non-scaling-stroke" />
        </svg>
      ) : null}
    </AbsoluteFill>
  )
}

// 3–6 — phone takes, shown as an 80% screen on the jaali-green stage. Full-bleed, the site's own captions (low on
// the phone screen) would sit under Instagram's caption and username; at 80% they land at y ≈ 1365–1475, clear of it.
const PS = 0.8
const PW = 1080 * PS
const PH = 1920 * PS
const PX = 1080 - 140 - PW // right edge on Instagram's right-UI line (940); 76 px left margin
const PY = 64

/** The jaali-green stage behind framed shots. */
const Stage = () => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 45%, ${C.mehndi} 0%, ${C.forest} 72%)` }} />
    <AbsoluteFill
      style={{
        opacity: 0.07,
        backgroundImage: `repeating-linear-gradient(45deg, ${C.gold} 0 1px, transparent 1px 46px), repeating-linear-gradient(-45deg, ${C.gold} 0 1px, transparent 1px 46px)`,
      }}
    />
  </>
)

/**
 * A captured phone screen in its frame. `pull` animates from full-bleed into the frame over the first frames
 * (the first framed scene), so the change of framing reads as the camera pulling back.
 */
function Screen({ children, pull = false }) {
  const f = useCurrentFrame()
  const p = pull ? ease(f, [0, 26], [0, 1], IN_OUT) : 1
  const s = 1 + (1 / PS - 1) * (1 - p) // 1.25 → 1
  const r = 44 * p
  return (
    <div
      style={{
        position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: r, overflow: 'hidden',
        transform: `translate(${-(PX + PW / 2 - 540) * (1 - p)}px, ${(960 - (PY + PH / 2)) * (1 - p)}px) scale(${s})`,
        boxShadow: `0 0 0 ${2 * p}px rgba(184,149,85,0.55), 0 60px 120px -30px rgba(0,0,0,${0.8 * p})`,
        background: C.forest,
      }}
    >
      {children}
    </div>
  )
}

const PhoneScene = ({ id, take, push = 1.03, from = 0, pull = false }) => (
  <Enter style={{ background: C.forest }}>
    <Stage />
    <Screen pull={pull}>
      <Push scene={id} to={push}>
        <Take name={take} scene={id} from={from} />
      </Push>
      <Grade vignette={0.3} />
    </Screen>
  </Enter>
)
const Story = () => <PhoneScene id="story" take="story" pull />
const Mandala = () => <PhoneScene id="mandala" take="mandala" push={1.05} from={30} /> // skip the faint first rings
const Bridal = () => <PhoneScene id="bridal" take="bridal" from={30} /> // skip the tail of the previous section

// 6 — Gallery: tap "Explore Full Gallery", the site's jaali curtain, a style chip, then a photo opens in the viewer
function Gallery() {
  const g = meta.gallery
  const k = 2.5 * PS // phone viewport px → output px inside the frame
  // the site's page curtain (take frames ~16–60) passes at about 2× speed; the time goes to the chip and the viewer
  const sw = g.events.swapped
  const map = [[0, 0], [20, 18], [38, sw + 26], [S.gallery.dur - 1, g.frames - 1]]
  const toScene = (t) => Math.round(interpolate(t, map.map((m) => m[1]), map.map((m) => m[0]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  const taps = g.taps.map((t) => ({ frame: toScene(t.frame), x: PX + t.x * k, y: PY + t.y * k }))
  return (
    <Enter style={{ background: C.forest }}>
      <Stage />
      <Screen>
        {/* The frame before the gallery page is detected is blank ivory: the old page's curtain has finished and the
            new one hasn't painted. On a 60 Hz screen that gap is shorter than a frame; at 30 fps it would flash. */}
        <Take name="gallery" scene="gallery" hold={[sw - 1]} map={map} />
        <Grade vignette={0.2} />
      </Screen>
      <Tap taps={taps} />
    </Enter>
  )
}

// 7 — Process: the desktop site in a window on a jaali-green stage
const FW = 1000
const FH = (FW * 900) / 1440
function Process() {
  const f = useCurrentFrame()
  const p = ease(f, [4, 30], [0, 1], SILK)
  const top = 740
  return (
    <Enter>
      <AbsoluteFill style={{ background: `radial-gradient(90% 55% at 50% 52%, ${C.mehndi} 0%, ${C.forest} 70%)` }} />
      <AbsoluteFill
        style={{
          opacity: 0.07,
          backgroundImage: `repeating-linear-gradient(45deg, ${C.gold} 0 1px, transparent 1px 46px), repeating-linear-gradient(-45deg, ${C.gold} 0 1px, transparent 1px 46px)`,
        }}
      />
      <div style={{ position: 'absolute', top: 330, left: 70, right: 70, textAlign: 'center' }}>
        <Fade at={2}>
          <div style={label(22)}>Desktop · the mehndi process</div>
        </Fade>
        <Reveal at={6} style={{ marginTop: 22 }}>
          <div style={{ fontFamily: serif, fontWeight: 500, fontSize: 96, lineHeight: 1.04, color: C.ivory }}>
            Made for <span style={{ fontStyle: 'italic', color: C.marigold }}>every</span> screen
          </div>
        </Reveal>
        <Fade at={16} y={14} style={{ marginTop: 20 }}>
          <div style={{ fontFamily: sans, fontSize: 30, color: 'rgba(248,240,223,0.72)' }}>Panels glide as you scroll; a henna vine follows.</div>
        </Fade>
      </div>
      <div
        style={{
          position: 'absolute', left: (1080 - FW) / 2, top, width: FW, borderRadius: 18, overflow: 'hidden',
          border: '1px solid rgba(184,149,85,0.45)', background: C.forest, opacity: p,
          transform: `perspective(1800px) translateY(${(1 - p) * 90}px) rotateX(${(1 - p) * 10}deg)`,
          boxShadow: '0 70px 110px -40px rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.4)',
        }}
      >
        <div style={{ height: 46, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 9, background: C.mehndi, borderBottom: '1px solid rgba(184,149,85,0.3)' }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: 6, background: 'rgba(248,240,223,0.25)' }} />
          ))}
          <div style={{ margin: '0 auto', padding: '6px 24px', borderRadius: 20, background: 'rgba(23,41,31,0.8)', fontFamily: sans, fontSize: 15, letterSpacing: '0.08em', color: 'rgba(248,240,223,0.7)' }}>
            rangraas.actoelevate.com
          </div>
          <div style={{ width: 51 }} />
        </div>
        <div style={{ position: 'relative', width: FW, height: FH }}>
          <Take name="process" scene="process" />
        </div>
      </div>
      <Grade vignette={0.35} />
    </Enter>
  )
}

// 8 — End card: the site's own intro mandala drawing around the wordmark, and where to see it
function EndCard() {
  return (
    <Enter style={{ background: C.forest }}>
      <AbsoluteFill style={{ transform: 'translateY(-150px)' }}>
        <Take name="endcard" scene="endcard" from={0} to={meta.endcard.frames - 1} />
      </AbsoluteFill>
      <Grade vignette={0.3} />
      <div style={{ position: 'absolute', top: 1290, width: '100%', textAlign: 'center' }}>
        <Fade at={16}>
          <div style={label(22)}>A concept website by ActoElevate</div>
        </Fade>
        <Fade at={24} y={12} style={{ marginTop: 22 }}>
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 42, letterSpacing: '0.02em', color: C.ivory }}>rangraas.actoelevate.com</div>
        </Fade>
        <Fade at={32} style={{ marginTop: 18 }}>
          <div style={{ fontFamily: sans, fontSize: 22, color: 'rgba(248,240,223,0.55)' }}>Fictional brand · placeholder photography</div>
        </Fade>
      </div>
    </Enter>
  )
}

const SCENES = [
  ['hook', Hook],
  ['entrance', Entrance],
  ['story', Story],
  ['mandala', Mandala],
  ['bridal', Bridal],
  ['gallery', Gallery],
  ['process', Process],
  ['endcard', EndCard],
  ['outro', ActoElevateOutro],
]

export function Reel({ safe = false }) {
  return (
    <AbsoluteFill style={{ background: C.forest }}>
      {SCENES.map(([id, Scene]) => (
        <Sequence key={id} from={S[id].from} durationInFrames={S[id].dur} name={id}>
          <Scene />
        </Sequence>
      ))}
      <Grain opacity={0.035} />
      {safe ? <SafeZones /> : null}
    </AbsoluteFill>
  )
}
