// Hand-built SVG ornaments: mandala, paisley, divider, marigold toran, lotus and a carved door.
// Strokes use currentColor so each section can tint them.

const TAU = Math.PI * 2
const f = (n) => +n.toFixed(2)

function petal(r1, r2, w) {
  const m = r1 + (r2 - r1) * 0.35
  const t = r2 - (r2 - r1) * 0.12
  return `M0 ${f(-r1)} C${f(w)} ${f(-m)} ${f(w * 0.55)} ${f(-t)} 0 ${f(-r2)} C${f(-w * 0.55)} ${f(-t)} ${f(-w)} ${f(-m)} 0 ${f(-r1)}Z`
}
function leaf(r1, r2, w) {
  const m = (r1 + r2) / 2
  return `M0 ${f(-r1)} Q${f(w)} ${f(-m)} 0 ${f(-r2)} Q${f(-w)} ${f(-m)} 0 ${f(-r1)}Z M0 ${f(-r1)} L0 ${f(-r2)}`
}
function arc(r1, r2, w) {
  return `M${f(-w)} ${f(-r1)} Q0 ${f(-r2 - (r2 - r1) * 0.6)} ${f(w)} ${f(-r1)}`
}

// Each ring: [type, count, inner radius, outer radius]. Outer radius of the whole mandala is 100.
export const MANDALA_RINGS = [
  ['circle', 1, 6, 6],
  ['petal', 8, 6, 18],
  ['circle', 1, 20, 20],
  ['leaf', 16, 21, 32],
  ['dots', 32, 35, 35],
  ['petal', 16, 37, 52],
  ['circle', 1, 54, 54],
  ['arc', 24, 56, 64],
  ['leaf', 32, 66, 78],
  ['dots', 48, 81, 81],
  ['petal', 24, 83, 98],
  ['circle', 1, 100, 100],
]

// Rotate every coordinate pair of a path made only of absolute M/L/C/Q/Z commands (as petal, leaf, arc are).
function rotatePath(d, deg) {
  const a = (deg * Math.PI) / 180
  const c = Math.cos(a)
  const sn = Math.sin(a)
  const nums = d.match(/-?\d*\.?\d+/g).map(Number)
  let k = 0
  return d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, () => {
    const x = nums[k++]
    const y = nums[k++]
    return `${f(x * c - y * sn)} ${f(x * sn + y * c)}`
  })
}

// One element per ring (a compound path), not one per petal: a mandala is ~13 nodes instead of ~216, which
// matters because the page shows a dozen of them. pathLength="1" spans the whole ring, so a dash-offset
// draw still traces it petal by petal.
function Ring({ type, n, r1, r2 }) {
  if (type === 'circle') return <circle data-line="" r={r1} fill="none" pathLength="1" />
  if (type === 'dots') {
    const r = 0.9
    let d = ''
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU
      const x = f(Math.sin(a) * r1 - r)
      const y = f(-Math.cos(a) * r1)
      d += `M${x} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
    }
    return <path data-dots="" d={d} fill="currentColor" stroke="none" />
  }
  const w = ((TAU * ((r1 + r2) / 2)) / n) * (type === 'arc' ? 0.5 : 0.42)
  const base = type === 'petal' ? petal(r1, r2, w) : type === 'leaf' ? leaf(r1, r2, w) : arc(r1, r2, w)
  let d = ''
  for (let i = 0; i < n; i++) d += rotatePath(base, (360 / n) * i)
  return <path data-line="" d={d} fill="none" pathLength="1" />
}

/** A layered mandala. Each ring is a <g data-ring> so GSAP can rotate and draw rings separately. */
export function Mandala({ className = '', strokeWidth = 0.6, rings = MANDALA_RINGS, title }) {
  return (
    <svg
      viewBox="-102 -102 204 204"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {rings.map(([type, n, r1, r2], i) => (
        <g key={i} data-ring={i}>
          <Ring type={type} n={n} r1={r1} r2={r2} />
        </g>
      ))}
    </svg>
  )
}

export function Paisley({ className = '', strokeWidth = 1.2 }) {
  return (
    <svg viewBox="0 0 100 130" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M58 6c-30 6-50 34-48 66 2 30 24 52 50 52 22 0 36-16 36-34 0-20-16-32-32-30-12 2-20 12-18 24" pathLength="1" />
      <path d="M58 6c8 10 4 22-4 30" pathLength="1" />
      <path d="M46 86c0-10 8-18 18-18s16 8 16 16-6 14-14 14" pathLength="1" />
      <path d="M30 70c-2-20 8-38 26-48M24 92c4 12 14 20 28 22" pathLength="1" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle key={i} cx={20 + i * 2} cy={56 + i * 9} r="1.6" fill="currentColor" stroke="none" />
      ))}
    </svg>
  )
}

export function Lotus({ className = '' }) {
  return (
    <svg viewBox="0 0 60 34" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M30 4c6 8 6 18 0 26-6-8-6-18 0-26Z" />
      <path d="M30 30c-4-10-12-16-22-16 2 10 10 16 22 16Zm0 0c4-10 12-16 22-16-2 10-10 16-22 16Z" />
      <path d="M30 30C22 26 10 26 2 30m28 0c8-4 20-4 28 0" />
    </svg>
  )
}

/** A thin rule with a lotus in the middle. */
export function Divider({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-40" />
      <span className="h-1.5 w-1.5 rotate-45 bg-current opacity-60" />
      <Lotus className="h-5 w-9" />
      <span className="h-1.5 w-1.5 rotate-45 bg-current opacity-60" />
      <span className="h-px flex-1 bg-current opacity-40" />
    </div>
  )
}

/** Hanging marigold strings (a toran). `strands` sets how many; lengths vary for a natural edge. */
export function Toran({ strands = 13, className = '', sway = true }) {
  const lengths = Array.from({ length: strands }, (_, i) => 5 + ((i * 7) % 5) + (i % 2 ? 0 : 3))
  return (
    <svg viewBox={`0 0 ${strands * 20} 150`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <defs>
        <radialGradient id="mg-o" cx="40%" cy="35%">
          <stop offset="0" stopColor="#F6C25A" />
          <stop offset=".6" stopColor="#E8A832" />
          <stop offset="1" stopColor="#B86E1E" />
        </radialGradient>
        <radialGradient id="mg-r" cx="40%" cy="35%">
          <stop offset="0" stopColor="#F08A3C" />
          <stop offset=".6" stopColor="#D96A22" />
          <stop offset="1" stopColor="#9C4318" />
        </radialGradient>
      </defs>
      <path d={`M0 4 ${Array.from({ length: strands }, (_, i) => `Q${i * 20 + 10} 16 ${i * 20 + 20} 4`).join(' ')}`} stroke="#B89555" strokeWidth="1.4" fill="none" />
      {lengths.map((len, i) => (
        <g key={i} className={sway ? 'sway' : ''} style={{ animationDelay: `${-i * 0.6}s`, transformOrigin: `${i * 20 + 10}px 10px` }}>
          <line x1={i * 20 + 10} y1={10} x2={i * 20 + 10} y2={10 + len * 11} stroke="#6E5A2E" strokeWidth=".8" />
          {Array.from({ length: len }, (_, k) => (
            <circle key={k} cx={i * 20 + 10} cy={16 + k * 11} r={k === len - 1 ? 3.2 : 5.4} fill={`url(#${(i + k) % 3 === 0 ? 'mg-r' : 'mg-o'})`} />
          ))}
          <path d={`M${i * 20 + 10} ${18 + len * 11}l-3 7h6z`} fill="#3F6B47" />
        </g>
      ))}
    </svg>
  )
}

/** One leaf of a carved haveli door: panels, studs and an arched top. Mirror it for the other leaf. */
export function DoorLeaf({ className = '', mirror = false }) {
  return (
    <svg viewBox="0 0 200 520" className={className} preserveAspectRatio="none" aria-hidden="true" style={mirror ? { transform: 'scaleX(-1)' } : undefined}>
      <defs>
        <linearGradient id="wood" x1="0" x2="1">
          <stop offset="0" stopColor="#3A2A20" />
          <stop offset=".5" stopColor="#5A4030" />
          <stop offset="1" stopColor="#3A2A20" />
        </linearGradient>
      </defs>
      <rect width="200" height="520" fill="url(#wood)" />
      <rect x="10" y="10" width="180" height="500" fill="none" stroke="#B89555" strokeWidth="2" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="26" y={40 + r * 156} width="148" height="132" fill="none" stroke="#8C6E3C" strokeWidth="2" />
          <rect x="38" y={52 + r * 156} width="124" height="108" fill="none" stroke="#B89555" strokeWidth="1" opacity=".7" />
          <g transform={`translate(100 ${106 + r * 156}) scale(.42)`} stroke="#B89555" fill="none" strokeWidth="2">
            <circle r="60" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d={petal(16, 56, 12)} transform={`rotate(${i * 30})`} />
            ))}
            <circle r="14" />
          </g>
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={k % 2 ? 174 : 26} cy={k < 2 ? 40 + r * 156 : 172 + r * 156} r="5" fill="#D4B271" />
          ))}
        </g>
      ))}
      <rect x="0" y="0" width="200" height="520" fill="none" stroke="#1E140E" strokeWidth="6" />
    </svg>
  )
}

/** An outline of a cusped Mughal arch, for framing headings and images. */
export function ArchOutline({ className = '' }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <path
        vectorEffect="non-scaling-stroke"
        d="M0 140V52C0 30 14 22 26 17c6-2.5 9-6.5 11-10.5 2.5 2 5.5 2.2 8 .5C47.5 5 49 2.5 50 0c1 2.5 2.5 5 5 7 2.5 1.7 5.5 1.5 8-.5 2 4 5 8 11 10.5C86 22 100 30 100 52v88"
      />
    </svg>
  )
}
