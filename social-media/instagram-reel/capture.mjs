// Captures the live RANGRAAS site for the reel, frame by frame, without touching the site's code
// (time is driven from outside: see lib.mjs). Build the site first (`npm run build` in rangraas/), then here:
//   npm run capture            all takes
//   npm run capture -- hook    only some
// Frames go to public/shots/<take>/000.jpg…, measured tap positions to public/shots/meta.json.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DESK, PHONE, SITE_BASE, between, launch, monotone, newPage, open, pinRange, record, settle, startServer } from './lib.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const outDir = join(here, 'public', 'shots')
mkdirSync(outDir, { recursive: true })
const metaPath = join(outDir, 'meta.json')
const meta = existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, 'utf8')) : {}
const only = process.argv.slice(2)
const want = (k) => only.length === 0 || only.includes(k)

// Desktop-class portrait window: wide enough for the full 3D and the one-line desktop nav, rendered at 0.84375
// so the screenshot is exactly 1080×1920.
const TALL = { width: 1280, height: 2276, dpr: 1080 / 1280, mobile: false }

const pathNow = (page) => page.evaluate((b) => location.pathname.slice(b.length - 1) || '/', SITE_BASE)
const centre = (page, src) =>
  page.evaluate((s) => {
    const el = new Function('return ' + s)()()
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), w: Math.round(r.width), h: Math.round(r.height) }
  }, src)

/** Real-time wait (clock not advancing) until every image in the viewport has loaded. */
async function imagesIn(page, ms = 8000) {
  const t0 = Date.now()
  while (Date.now() - t0 < ms) {
    const ok = await page.evaluate(() => {
      document.querySelectorAll('img[loading="lazy"]').forEach((im) => (im.loading = 'eager'))
      return [...document.images].filter((im) => {
        const r = im.getBoundingClientRect()
        return r.bottom > -200 && r.top < innerHeight + 200
      }).every((im) => im.complete && im.naturalWidth > 0)
    })
    if (ok) return
    await page.waitForTimeout(100)
  }
}

/**
 * First pointer move starts the hero's 3D (site behaviour). With wait, time advances until the lazy 3D chunk has
 * mounted (React's Suspense reveal runs on a timer, so the clock must move). Without wait (during a take) the event
 * is only dispatched: the scene mounts over the next recorded frames, as for a real visitor.
 */
async function start3D(p, vp, { wait = true } = {}) {
  await p.page.evaluate(([x, y]) => window.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y })), [vp.width / 2, vp.height / 2])
  if (!wait) return
  for (let i = 0; i < 150; i++) {
    if (await p.page.evaluate(() => !!document.querySelector('section canvas') && !document.querySelector('.hero-toran'))) return
    await p.page.waitForTimeout(80)
    await p.tick(2)
  }
  throw new Error('3D scene did not mount')
}

/** Scroll the planned positions with time running, so images, reveals and pins are loaded before recording. */
async function prewarm(p, ys) {
  for (const y of ys) {
    await p.page.evaluate((v) => window.scrollTo(0, v), Math.round(y))
    await settle(p, 500)
    await imagesIn(p.page)
  }
}

async function run() {
  const { proc, base } = await startServer()
  console.log('Serving dist on', base)
  const browser = await launch()
  // Warm the GPU process first: the first WebGL scene in a fresh browser sometimes never showed in screenshots
  // (the hook came out as the photo fallback). A throwaway context that draws once avoids it.
  {
    const w = await browser.newPage()
    await w.setContent('<canvas width="64" height="64"></canvas>')
    await w.evaluate(() => {
      const gl = document.querySelector('canvas').getContext('webgl2')
      gl.clearColor(1, 0, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
    })
    await w.waitForTimeout(500)
    await w.screenshot()
    await w.close()
  }
  const t = (name, frames) => (writeFileSync(metaPath, JSON.stringify(meta, null, 2)), console.log(`  ${name}: ${frames} frames`))
  try {
    // ---------- hook: the full-quality 3D haveli alone (page text hidden), already moving through the arches ----------
    if (want('hook')) {
      const p = await newPage(browser, TALL)
      await open(p, base, '/')
      await p.page.addStyleTag({ content: 'header, .hero-copy, .hero-cue, a[href="#main"] { visibility: hidden !important }' })
      await start3D(p, TALL)
      await settle(p, 2600) // scene ready + 1.6 s cross-fade from the photo
      const r = await pinRange(p.page, 'section[aria-label="Welcome to RANGRAAS"]')
      // a steady dolly: moving from the first frame, stopping before the hero's fade to ivory (0.7)
      const y = monotone([[0, 0], [40, 0.12], [110, 0.6]])
      const frames = 110
      await record(p, outDir, 'hook', frames, (i) => ({ y: y(i) * r.len }))
      meta.hook = { frames, viewport: TALL }
      t('hook', frames)
      await p.ctx.close()
    }

    // ---------- entrance: the real first visit: intro loader, panels part, headline rises, 3D fades in ----------
    if (want('entrance')) {
      const p = await newPage(browser, TALL, { intro: true })
      // warm the cache (3D chunk, photos, fonts) with one visit, then load again for the take
      await open(p, base, '/', { advanceMs: 4000 })
      await start3D(p, TALL) // caches the 3D chunk and its assets
      await p.page.evaluate(() => sessionStorage.removeItem('rangraas-intro'))
      await p.page.goto(`${base}/`)
      await p.page.waitForSelector('[aria-label="Loading RANGRAAS"]')
      await p.page.evaluate(() => document.fonts.ready)
      await p.page.waitForLoadState('networkidle')
      const frames = 160
      const move = 100 // the intro finishes at ~95 (3.15 s)
      await record(p, outDir, 'entrance', frames, (i) => ({ before: i === move ? () => start3D(p, TALL, { wait: false }) : null }))
      meta.entrance = { frames, viewport: TALL, events: { move } }
      t('entrance', frames)
      await p.ctx.close()
    }

    // ---------- story (phone): doors open, courtyard, pattern draws, bride opens, grid ----------
    if (want('story')) {
      const p = await newPage(browser, PHONE)
      await open(p, base, '/', { advanceMs: 2500 })
      const r = await pinRange(p.page, 'section[aria-label="The story of a mehndi celebration"]')
      const frames = 156
      const y = (i) => r.top + between(i, 6, frames - 4, 0, r.len)
      await prewarm(p, [r.top, r.top + r.len * 0.5, r.top + r.len, r.top])
      await settle(p, 1500)
      await record(p, outDir, 'story', frames, (i) => ({ y: y(i) }))
      meta.story = { frames, viewport: PHONE }
      t('story', frames)
      await p.ctx.close()
    }

    // ---------- mandala (phone): rings draw and turn, iris opens on the detail photo ----------
    if (want('mandala')) {
      const p = await newPage(browser, PHONE)
      await open(p, base, '/', { advanceMs: 2500 })
      const r = await pinRange(p.page, 'section[aria-label="A mandala, line by line"]')
      const frames = 132
      const y = (i) => r.top + between(i, 4, frames - 2, r.len * 0.12, r.len * 0.97) // the first rings are too faint to read
      await prewarm(p, [r.top, r.top + r.len * 0.9, r.top + r.len * 0.12])
      await settle(p, 1500)
      await record(p, outDir, 'mandala', frames, (i) => ({ y: y(i) }))
      meta.mandala = { frames, viewport: PHONE }
      t('mandala', frames)
      await p.ctx.close()
    }

    // ---------- bridal (phone): the arch grows into the full-bleed bride, title rises ----------
    if (want('bridal')) {
      const p = await newPage(browser, PHONE)
      await open(p, base, '/', { advanceMs: 2500 })
      const r = await pinRange(p.page, '.bs-stage')
      const frames = 114
      const start = r.top - PHONE.height * 0.35
      const y = (i) => between(i, 0, frames - 6, start, r.top + r.len)
      await prewarm(p, [start, r.top + r.len, start])
      await settle(p, 1500)
      await record(p, outDir, 'bridal', frames, (i) => ({ y: y(i) }))
      meta.bridal = { frames, viewport: PHONE }
      t('bridal', frames)
      await p.ctx.close()
    }

    // ---------- gallery (phone): tap "Explore full gallery", curtain, filter chip, open a photo, next photo ----------
    if (want('gallery')) {
      const p = await newPage(browser, PHONE)
      await open(p, base, '/gallery') // warm the gallery photos into the cache
      await prewarm(p, [0, 900, 1800, 0])
      await open(p, base, '/', { advanceMs: 2500 })
      const link = await p.page.evaluate(() => {
        const a = [...document.querySelectorAll('main a[href$="/gallery"]')].filter((x) => /gallery/i.test(x.textContent)).pop()
        const r = a.getBoundingClientRect()
        return { top: r.top + scrollY, h: r.height }
      })
      const y0 = Math.round(link.top - PHONE.height * 0.62)
      await prewarm(p, [y0])
      await settle(p, 1000)
      const ev = { link: 14, chip: 96, photo: 122 } // no 'next' tap: measured at (390, 722) css px = (888, 1508) in the framed reel, under Instagram's bottom and right UI
      const frames = 156
      const info = { taps: [] }
      let path = '/'
      let swapped = null
      let yG = null
      await record(p, outDir, 'gallery', frames, async (i) => {
        // the URL changes as soon as the curtain starts; the gallery page mounts only after the exit animation
        const mounted = swapped == null && (await p.page.evaluate(() => !!document.querySelector('[aria-label="Filter by style"]')))
        if (mounted) {
          path = await pathNow(p.page)
          swapped = i
          await imagesIn(p.page)
          const chips = await p.page.evaluate(() => {
            const r = document.querySelector('[aria-label="Filter by style"]').getBoundingClientRect()
            return r.top + scrollY
          })
          yG = Math.round(chips - 120)
        }
        let y = i <= ev.link ? y0 : swapped == null || i < swapped + 22 ? undefined : between(i, swapped + 22, ev.chip - 8, 0, yG)
        let before = null
        if (i === ev.link) {
          info.taps.push({ frame: i, ...(await centre(p.page, `() => [...document.querySelectorAll('main a[href$="/gallery"]')].filter((x) => /gallery/i.test(x.textContent)).pop()`)) })
          before = () => p.page.evaluate(() => [...document.querySelectorAll('main a[href$="/gallery"]')].filter((x) => /gallery/i.test(x.textContent)).pop().click())
        }
        if (i === ev.chip) {
          // the first style chip fully on screen after "All"
          const src = `() => [...document.querySelectorAll('[aria-label="Filter by style"] button')].slice(1).find((b) => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth })`
          info.chip = await centre(p.page, src)
          info.chipLabel = await p.page.evaluate((s) => new Function('return ' + s)()()?.textContent.trim(), src)
          info.taps.push({ frame: i, ...info.chip })
          before = () => p.page.evaluate((s) => new Function('return ' + s)()().click(), src)
        }
        if (i === ev.photo) {
          const src = `() => [...document.querySelectorAll('button[aria-label^="Open photo"]')].find((b) => { const r = b.getBoundingClientRect(); return r.top > 120 && r.bottom < innerHeight })`
          info.taps.push({ frame: i, ...(await centre(p.page, src)) })
          before = () => p.page.evaluate((s) => new Function('return ' + s)()().click(), src)
        }
        if (i === ev.next) {
          const src = `() => [...document.querySelectorAll('button[aria-label="Next photo"]')].find((b) => b.offsetParent)`
          info.taps.push({ frame: i, ...(await centre(p.page, src)) })
          before = async () => {
            await p.page.evaluate((s) => new Function('return ' + s)()().click(), src)
            await imagesIn(p.page)
          }
        }
        if (i === ev.photo + 2) await imagesIn(p.page)
        return { y, before }
      })
      meta.gallery = { frames, viewport: PHONE, events: { ...ev, swapped }, ...info }
      t('gallery', frames)
      console.log('   ', JSON.stringify(info))
      await p.ctx.close()
    }

    // ---------- process (desktop, shown in a window): panels slide, the henna vine draws to its dot ----------
    if (want('process')) {
      const p = await newPage(browser, DESK)
      await open(p, base, '/', { advanceMs: 2500 })
      const r = await pinRange(p.page, '.pr-track')
      const frames = 120
      const y = (i) => r.top + between(i, 6, frames - 6, 0, r.len)
      await prewarm(p, [r.top, r.top + r.len * 0.35, r.top + r.len * 0.7, r.top + r.len, r.top])
      await settle(p, 1500)
      await record(p, outDir, 'process', frames, (i) => ({ y: y(i) }))
      meta.process = { frames, viewport: DESK }
      t('process', frames)
      await p.ctx.close()
    }

    // ---------- endcard (phone): the site's own intro, mandala drawing around the wordmark ----------
    if (want('endcard')) {
      const p = await newPage(browser, PHONE, { intro: true })
      await open(p, base, '/')
      await p.page.evaluate(() => sessionStorage.removeItem('rangraas-intro'))
      await p.page.goto(`${base}/`)
      await p.page.waitForSelector('[aria-label="Loading RANGRAAS"]')
      await p.page.evaluate(() => document.fonts.ready)
      await p.page.waitForLoadState('networkidle')
      const frames = 62 // stop before the centre fades (2.05 s)
      await record(p, outDir, 'endcard', frames, () => ({}))
      meta.endcard = { frames, viewport: PHONE }
      t('endcard', frames)
      await p.ctx.close()
    }

    writeFileSync(metaPath, JSON.stringify(meta, null, 2))
  } finally {
    await browser.close()
    proc.kill()
  }
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
