# RANGRAAS Instagram reel

A 29.4-second vertical reel (1080×1920, 30 fps, H.264, silent) made only from frame-by-frame captures of the real RANGRAAS site. Nothing in it is a mock-up: every site shot is the built site (`rangraas/dist`) running in Chromium.

- **Final video:** `out/rangraas-reel.mp4`
- **Cover:** `out/cover.png`
- Size: about 22 MB. Cover: 1080×1920, frame 66 of the reel (the hook title, centred so it survives the 3:4 grid crop).
- Both files are git-ignored. Regenerate them with the commands below.

## Commands

```bash
npm install
(cd ../.. && npm run build)   # the site must be built first
npm run capture               # all takes; or: npm run capture -- gallery process
npm run render                # out/rangraas-reel.mp4
npm run cover                 # out/cover.png
npm run studio                # preview and scrub
```

## How the capture works without touching the site

The ELEVEN22 reel used a capture mode built into that site. RANGRAAS has none, and the site must not be changed for the reel, so `lib.mjs` controls time from outside.

**Playwright's fake clock** (`page.clock`) drives `Date`, `performance.now`, timers and `requestAnimationFrame`. That covers:
- GSAP and ScrollTrigger scrubs;
- three.js;
- the staged home sections;
- Framer Motion's JavaScript animations.

Two details matter:
- **Call `clock.pauseAt()` after `clock.install()`.** Without it the fake clock still runs in real time between frames. That happened in the first capture: the loader ran ahead and the 3D appeared at once instead of fading in.
- **Step one frame at a time.** Each frame advances the clock by exactly 1/30 s with `runFor`.

**CSS animations and transitions, and Framer Motion's browser-native animations**, aren't on that clock. Every frame, each animation in `document.getAnimations()` is paused and set to the time it has existed. When it reaches its end it is finished, so Framer's `AnimatePresence` still completes page changes.

**The 3D hero** starts on the visitor's first input, as on the live site. The capture sends one synthetic pointer move, then waits in real time, with the clock frozen, for the 3D code to load.

**Viewports:**

| Take | Window | Why |
|---|---|---|
| Hook, Entrance | 1280 × 2276 at 0.84375 pixel ratio (1080 × 1920 output) | Desktop-class: the full 3D (4 arch frames, antialiasing) and the one-line desktop nav. At exactly 1080 px wide, the desktop nav wraps (a site bug, noted below). |
| Story, Mandala, Bridal, Gallery, End card | 432 × 768 at 2.5 (1080 × 1920 native) | The real phone layout, shown at 80% inside a rounded gold-edged frame so the site's own text stays clear of Instagram's bottom UI. |
| Process | 1440 × 900 | The horizontal process only runs on desktop. Shown in a window. |

## Site issue found while capturing (fixed)

At window widths of roughly 1024–1150 px (tablets in landscape), the desktop header wrapped: "Bridal Mehndi" and "Book your appointment" each broke onto two lines. Fixed in `src/components/navigation/Header.jsx`: the full menu now starts at 1280 px (`xl`), with the menu button below that. It was checked at 1024, 1100, 1150, 1279, 1280 and 1440 px: nothing wraps and nothing overflows.

## Storyboard (as rendered)

The grid is 100 BPM: one beat is 18 frames (0.6 s). Each scene overlaps the previous one by one beat.

| Time | Scene | On screen | Overlay |
|---|---|---|---|
| 0.0–3.0 s | Hook | The 3D haveli at full quality, already moving through the arches: garlands, petals and diyas | "ActoElevate · Concept build"; हर हाथ में एक कहानी; "Every hand tells a *story.*"; lotus rule |
| 2.4–5.4 s | Entrance | Revealed through the site's cusped arch, with a gold outline. The real first visit: loader, panels part, the headline rises, and the 3D fades in after the visitor's first move. Time-remapped: the loader plays under the wipe and the photo hero passes at about 2×, so the 3D is on screen for the second half of the shot. | none |
| 4.8–9.6 s | Story | Pinned story: carved doors open, the courtyard, the pattern draws, the bride opens from the mandala, the portfolio grid | the site's own captions |
| 9.0–13.2 s | Mandala | Rings draw and turn, then the iris opens on the black-and-gold mehndi detail | the site's own text |
| 12.6–16.2 s | Bridal | The arch grows into the bride; "Every bride deserves a story written in mehndi." | the site's own text |
| 15.6–21.0 s | Gallery | Tap "Explore Full Gallery" (the last gallery link on the home page), the site's jaali curtain (time-remapped to pass about 2× faster), the gallery, tap the "Bridal" chip, the grid changes, tap a photo, the lightbox opens | tap markers at measured positions |
| 20.4–24.0 s | Process | The desktop site in a window on a jaali-green stage: panels slide, the henna vine draws to its dot | "Desktop · the mehndi process"; "Made for *every* screen" |
| 23.4–26.4 s | End card | The site's own intro mandala drawing around the wordmark | "A concept website by ActoElevate"; rangraas.actoelevate.com; "Fictional brand · placeholder photography" |
| 25.8–29.4 s | Outro | `ActoElevateOutro` (playbook template, unchanged) | — |

**Capture notes:** the chip tap landed on "Bridal" (the first chip fully on screen after "All"). A planned "next photo" tap was dropped: measured in the framed reel it lands at (888, 1508), under Instagram's bottom and right-hand UI. One captured frame (gallery take frame 32) is blank ivory; the reel holds the previous frame over it. A real-time check in a normal browser found no such gap (the curtain covers every frame), so it's an artefact of stepping animations by hand, not a site bug. The framed phone screen sits 32 px left of centre, so its right edge stays clear of Instagram's right-hand buttons.

**Left out on purpose:** the testimonials (they're samples), the contact form, and any booking call to action. RANGRAAS is fictional.

**Grade:** a light warm soft-light layer, a green multiply in the shadows, a vignette and fine grain. Each shot has a slow push-in (1.00 → 1.03–1.07). Transitions are 12-frame ease-in-out cross-fades, plus one arch wipe.

## Music and sound (added in the Instagram app; the master is silent)

Pick a track at about **100 BPM**, or re-time `timing.json` to match the track and re-render. The cuts sit on the beat grid.

What to look for in Instagram's library (browse by mood, since Business accounts hide most chart songs):
- **Best fit:** a slow, warm Indian instrumental: santoor, sitar or shehnai over soft tabla, building gently. Search moods like "Indian", "wedding", "elegant", "cinematic".
- **Alternative:** a modern cinematic piano and strings bed with a light tabla loop. It's more "luxury ad" and less "traditional".
- **Avoid:** loud Bollywood vocal tracks. Lyrics fight the on-screen text, and chart songs are usually unavailable to Business accounts anyway.

Royalty-free options, if mixed into the MP4: YouTube Audio Library, Pixabay Music or Uppbeat. Check the licence allows commercial use.

**Sound-effect cues** (only if mixed in later; none are in this master):

| Time | Moment | Sound |
|---|---|---|
| 0.0 s | Hook | Soft temple-bell shimmer |
| 2.4 s | Arch wipe | Light whoosh |
| ~6 s | Story doors open | Wooden door creak |
| ~11 s | Mandala iris | Soft chime |
| 15.6–20 s | Gallery taps | Quiet ghungroo ticks |
| 25.8 s | Outro | A low swell |

## Instagram caption (draft, not posted)

```
Every hand tells a story. Your website should too. ✨

We built RANGRAAS, a concept website for an Indian mehndi artistry studio, to show what a premium studio site can feel like:

→ A 3D haveli entrance you move through as you scroll
→ A story that unfolds: carved doors, a courtyard, a bride's hands
→ A mandala that draws itself, line by line
→ A gallery made for bridal portfolios, with style filters
→ Looks beautiful on phone, tablet and desktop

Concept project: RANGRAAS is a fictional brand and the photos are placeholders. The design and code are real.

🔗 See it live: https://rangraas.actoelevate.com (link in bio)

Mehndi artist, bridal studio or salon running bookings through DMs? We build websites, dashboards and automations that fit how you work.

💬 Comment or DM "BUILD" and we'll send you a free 15-minute consultation slot.

#mehndi #mehndiartist #bridalmehndi #hennaartist #mehndidesign #websitedesign #webdevelopment #3dwebsite #smallbusiness #actoelevate
```

The hashtags have been spell-checked. `#mehndiartist`, `#bridalmehndi` and `#hennaartist` reach the niche; the rest match earlier ActoElevate posts.
