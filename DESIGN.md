# RANGRAAS design notes

## Idea

Walking into a Rajasthani haveli on the evening of a mehndi ceremony: through a carved doorway, under marigold torans, past brass diyas, into a courtyard where the patterns are drawn. The site should feel like that walk, not like a salon booking page or a wedding-invitation template.

## Palette

| Role | Colour |
|---|---|
| Deep mehndi green (bands, buttons) | `#263C2E` |
| Dark forest green (hero, footer, dark sections) | `#17291F` |
| Warm ivory (page background) | `#F8F0DF` |
| Antique gold (ornament lines, accents only) | `#B89555` |
| Marigold (highlight words, garlands) | `#E8A832` |
| Vermilion (italic accent words, active links) | `#A83D2D` |
| Terracotta (labels, Devanagari accents) | `#B86E50` |
| Muted beige (alternate light sections) | `#DCCDB2` at 45% |
| Deep brown (body text) | `#453128` |

Sections alternate between forest green and ivory, with beige for variety. Gold is kept to thin lines and small marks so it reads as antique metal, not glitter.

## Type

- **Cormorant Garamond** for headings: large, editorial, with *italic* accent phrases in vermilion or marigold.
- **DM Sans** for body copy and small uppercase labels (0.32em tracking).
- **Noto Serif Devanagari** for the Hindi lines (रंगरास, हर हाथ में एक कहानी and each section's Hindi label).

## Ornament system

All drawn in code, so they stay sharp and can animate:

- **Mandala** (`Ornaments.jsx`): 12 rings of petals, leaves, arcs and dots. Each ring is a separate `<g>`, so GSAP can draw it line by line and turn rings in opposite directions.
- **Cusped Mughal arch**: used as a CSS mask on photos (`.arch`) and as a gold outline (`ArchOutline`). The same profile is extruded into the 3D hero.
- **Paisley, lotus, divider, toran (marigold strings), carved door leaf**, and a **jaali** lattice drawn in CSS.

## Motion

- **Easing:** `power3/power4.out` for entrances, `cubic-bezier(0.76,0,0.24,1)` for curtains and wipes. Nothing bounces except the small process-step markers.
- **Intro (≈2.6 s):** mandala draws, the wordmark rises, the tagline appears, two green panels part like doors.
- **Hero:** three.js haveli corridor of four cusped arches (green to sandstone, getting warmer toward the sunlit courtyard), with gold bands, pillars, jaali windows, marigold garlands, flickering diyas, a rangoli floor and falling petals. The camera follows the mouse a little and walks through the first arch as you scroll.
- **Story sequence (pinned):** carved doors open → courtyard → a mandala and paisleys draw over it → a bridal photo opens from the centre → it shrinks into a portfolio grid.
- **Mandala section (pinned):** the mandala builds ring by ring, then the centre opens like an iris onto a photo.
- **Bridal story:** an arched photo widens to full screen.
- **Process:** horizontal pinned track on desktop with a henna vine drawing along the top; a simple stack on phones.
- **Page changes:** a green jaali curtain with a turning mandala.

Only a few sections pin (hero, story, mandala, bridal, process on desktop), so the page never feels stuck. Everything respects `prefers-reduced-motion`.
