// Frame-by-frame capture of the RANGRAAS site WITHOUT changing the site: time is controlled from outside.
//
// - Playwright's fake clock (page.clock) drives Date, performance.now, timers and requestAnimationFrame, so GSAP,
//   ScrollTrigger scrubs, three.js (React Three Fiber), the staged home mount and Framer Motion's JS animations
//   all advance exactly 1/30 s per captured frame.
// - CSS animations/transitions and Framer Motion's browser-native (WAAPI) animations are not on that clock: every
//   frame, each one in document.getAnimations() is paused and set to the time it has been alive in frames.
//   When one reaches its end it is finished (so Framer's AnimatePresence sees it complete).
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync } from 'node:fs'
import { createServer } from 'node:net'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const here = dirname(fileURLToPath(import.meta.url))
export const siteRoot = resolve(here, '..', '..')
export const FPS = 30
export const FRAME_MS = 1000 / FPS

/** Viewports. PHONE renders 1080×1920 natively; DESK_P is a desktop-class portrait window for the full 3D. */
export const PHONE = { width: 432, height: 768, dpr: 2.5, mobile: true }
export const DESK_P = { width: 1080, height: 1920, dpr: 1, mobile: false }
export const DESK = { width: 1440, height: 900, dpr: 1, mobile: false }

export const SITE_BASE = (readFileSync(join(siteRoot, 'dist', 'index.html'), 'utf8').match(/src="([^"]*)assets\//) || [, '/'])[1]

function freePort() {
  return new Promise((res) => {
    const s = createServer()
    s.listen(0, () => {
      const { port } = s.address()
      s.close(() => res(port))
    })
  })
}

export async function startServer() {
  const port = await freePort()
  const viteBin = join(siteRoot, 'node_modules', 'vite', 'bin', 'vite.js')
  const proc = spawn(process.execPath, [viteBin, 'preview', '--port', String(port), '--strictPort'], { cwd: siteRoot, stdio: ['ignore', 'pipe', 'pipe'] })
  await new Promise((res, rej) => {
    const timer = setTimeout(() => (proc.kill(), rej(new Error('vite preview did not start in 30s'))), 30000)
    proc.stdout.on('data', (d) => {
      if (String(d).replace(/\x1b\[[0-9;]*m/g, '').includes('Local:')) (clearTimeout(timer), res())
    })
    proc.on('exit', (code) => rej(new Error(`vite preview exited (${code})`)))
  })
  return { proc, base: `http://localhost:${port}${SITE_BASE.replace(/\/$/, '')}` }
}

export const launch = () => chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

// Runs in the page before any site code.
function pageSetup({ intro }) {
  try {
    if (intro) sessionStorage.removeItem('rangraas-intro')
    else sessionStorage.setItem('rangraas-intro', '1')
  } catch {}
  const born = new WeakMap()
  window.__cssFrame = (frame) => {
    for (const a of document.getAnimations()) {
      if (!born.has(a)) born.set(a, frame)
      if (a.playState === 'finished' || a.playState === 'idle') continue
      const t = (frame - born.get(a)) * (1000 / 30)
      const end = a.effect?.getComputedTiming().endTime
      if (Number.isFinite(end) && t >= end) {
        a.finish()
        continue
      }
      a.pause()
      a.currentTime = t
    }
  }
}

export async function newPage(browser, vp, { intro = false } = {}) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.dpr,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
    reducedMotion: 'no-preference',
  })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => console.error('  [pageerror]', e.message))
  page.on('console', (m) => m.type() === 'error' && console.error('  [console]', m.text().slice(0, 200)))
  await page.clock.install({ time: new Date('2026-12-16T10:00:00Z') })
  // install() leaves the fake clock running in real time; pause it so time moves ONLY via tick()
  await page.clock.pauseAt(new Date('2026-12-16T10:00:01Z'))
  await page.addInitScript(pageSetup, { intro })
  let frame = 0
  /** Advance one frame of time (fake clock + CSS/WAAPI animations). */
  const tick = async (n = 1) => {
    for (let k = 0; k < n; k++) {
      await page.clock.runFor(FRAME_MS)
      frame++
      await page.evaluate((f) => window.__cssFrame?.(f), frame)
    }
  }
  return { ctx, page, tick }
}

/** Load a page and let it settle: network, fonts, images, staged sections; time advances while waiting. */
export async function open(p, base, path, { advanceMs = 1500 } = {}) {
  await p.page.goto(`${base}${path}`)
  await settle(p, advanceMs)
}

export async function settle({ page, tick }, advanceMs = 600) {
  await page.waitForLoadState('networkidle').catch(() => {})
  await tick(Math.round(advanceMs / FRAME_MS))
  for (let i = 0; i < 80; i++) {
    await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((im) => (im.loading = 'eager')))
    const ok = await page.evaluate(() => [...document.images].every((im) => im.complete && (im.naturalWidth > 0 || !im.currentSrc)))
    if (ok) break
    await page.waitForTimeout(100)
    await tick(1)
  }
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle').catch(() => {})
}

/** Monotone cubic through [[x, y], ...]: smooth, no overshoot. */
export function monotone(keys) {
  const n = keys.length
  const xs = keys.map((k) => k[0])
  const ys = keys.map((k) => k[1])
  const d = xs.slice(0, -1).map((x, i) => (ys[i + 1] - ys[i]) / (xs[i + 1] - x))
  const m = ys.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2))
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = m[i + 1] = 0
      continue
    }
    const a = m[i] / d[i]
    const b = m[i + 1] / d[i]
    const h = a * a + b * b
    if (h > 9) {
      const t = 3 / Math.sqrt(h)
      m[i] = t * a * d[i]
      m[i + 1] = t * b * d[i]
    }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0]
    if (x >= xs[n - 1]) return ys[n - 1]
    let i = 0
    while (x > xs[i + 1]) i++
    const hh = xs[i + 1] - xs[i]
    const t = (x - xs[i]) / hh
    const t2 = t * t
    const t3 = t2 * t
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * hh * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * hh * m[i + 1]
  }
}
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (v) => Math.min(1, Math.max(0, v))
export const between = (i, a, b, from, to, ease = easeInOut) => from + (to - from) * ease(clamp01((i - a) / Math.max(1, b - a)))

export function takeDir(outDir, name) {
  const dir = join(outDir, name)
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  return dir
}

/**
 * Record `frames` frames. step(i) returns { y } (scroll position, set before time advances) and may return
 * `before` (an action run before the frame's time step, e.g. a click). Saves JPEGs 000.jpg… in outDir/name.
 */
export async function record(p, outDir, name, frames, step) {
  const dir = takeDir(outDir, name)
  for (let i = 0; i < frames; i++) {
    const s = (await step(i)) || {}
    if (s.y != null) await p.page.evaluate((y) => window.scrollTo(0, y), Math.round(s.y))
    if (s.before) await s.before()
    await p.tick(1)
    await p.page.screenshot({ path: join(dir, `${String(i).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 92 })
  }
  return { frames }
}

/** Absolute (document) rect of the first element matching a selector. */
export const rect = (page, sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { top: r.top + scrollY, left: r.left, w: r.width, h: r.height }
  }, sel)

/** Top of the pin spacer around a pinned element (or the element itself), and its scroll length. */
export const pinRange = (page, sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s)
    const sp = el.closest('.pin-spacer') || el
    const r = sp.getBoundingClientRect()
    return { top: r.top + scrollY, len: sp.offsetHeight - innerHeight, h: sp.offsetHeight }
  }, sel)
