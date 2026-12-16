// Beat grid shared by capture.mjs and the Remotion composition. Each scene starts one beat (overlapBeats) before
// the previous one ends, so scenes cross-fade on the beat. Edit timing.json (bpm, beats per scene), then
// re-run `npm run capture` and `npm run render`.
export function computeTiming({ fps, bpm, overlapBeats = 1, scenes }) {
  const fpb = (fps * 60) / bpm // frames per beat (18 at 100 BPM, 30 fps)
  const out = {}
  let beat = 0
  for (const s of scenes) {
    const from = Math.round(beat * fpb)
    out[s.id] = { from, dur: Math.round((beat + s.beats) * fpb) - from, beats: s.beats }
    beat += s.beats - overlapBeats
  }
  const last = scenes[scenes.length - 1]
  return { fps, bpm, fpb, overlap: Math.round(overlapBeats * fpb), scenes: out, total: out[last.id].from + out[last.id].dur }
}
