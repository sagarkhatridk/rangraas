import images from './images.json'

// The seven gallery categories. `cover` and `hero` are image slugs from images.json.
export const CATEGORIES = [
  {
    slug: 'bridal',
    name: 'Bridal',
    title: 'Traditional Bridal Mehndi',
    hindi: 'दुल्हन',
    cover: 'bridal-rings',
    hero: 'bridal-jewels',
    short: 'Full hands, wrists and feet, filled with fine detail and the motifs that mean the most to the bride.',
    intro:
      'Bridal mehndi is the most detailed work of all. The design runs from fingertip to elbow and across the feet, mixing paisleys, lotuses, peacocks and personal symbols into one continuous composition.',
  },
  {
    slug: 'traditional',
    name: 'Traditional',
    title: 'Traditional Mehndi',
    hindi: 'परंपरा',
    cover: 'trad-full',
    hero: 'trad-black',
    short: 'Dense, classic patterns: mandalas, mango paisleys and fine checks that cover the whole hand.',
    intro:
      'Traditional mehndi fills the hand with dense, balanced pattern. Mandalas sit at the centre of the palm, framed by vines, paisleys and fine fill-work that leaves very little skin bare.',
  },
  {
    slug: 'rajasthani',
    name: 'Rajasthani',
    title: 'Rajasthani Mehndi',
    hindi: 'राजस्थानी',
    cover: 'raj-figure',
    hero: 'raj-arm',
    short: 'Storytelling designs with figures, palace arches, peacocks and elephants drawn in fine line.',
    intro:
      'Rajasthani mehndi tells stories. Its fine lines hold figures, doli processions, jharokhas, peacocks and elephants, arranged in panels that read like a miniature painting.',
  },
  {
    slug: 'arabic',
    name: 'Arabic',
    title: 'Arabic Mehndi',
    hindi: 'अरबी',
    cover: 'arabic-trail',
    hero: 'arabic-wood',
    short: 'Bold, flowing trails of flowers and leaves, with generous space between the shapes.',
    intro:
      'Arabic mehndi is bold and open. Large flowers and leaves run diagonally across the hand in a single trail, with shading and plenty of bare skin to let each shape breathe.',
  },
  {
    slug: 'indo-arabic',
    name: 'Indo-Arabic',
    title: 'Indo-Arabic Mehndi',
    hindi: 'इंडो-अरबी',
    cover: 'indo-bold',
    hero: 'indo-shade',
    short: 'Arabic flow with Indian detail: bold florals filled with fine traditional patterns.',
    intro:
      'Indo-Arabic mehndi mixes the two: the bold trailing layout of Arabic designs, filled with the fine nets, paisleys and dots of Indian work.',
  },
  {
    slug: 'minimal',
    name: 'Minimal',
    title: 'Minimal Mehndi',
    hindi: 'सरल',
    cover: 'minimal-mandala',
    hero: 'minimal-roses',
    short: 'A single mandala, a fingertip pattern or a delicate line: quick, light and modern.',
    intro:
      'Minimal mehndi keeps it light: a single mandala on the back of the hand, a fine line along a finger, or small motifs on the palm. Ideal for guests and smaller occasions.',
  },
  {
    slug: 'festive',
    name: 'Festive',
    title: 'Festive Mehndi',
    hindi: 'त्योहार',
    cover: 'festive-ribbons',
    hero: 'festive-marigold',
    short: 'Designs for Karva Chauth, Teej, Eid, Diwali and every celebration in between.',
    intro:
      'Festive mehndi is made for the season: Teej, Karva Chauth, Eid, Diwali and family functions. Round mandalas, bright patterns and designs that are quick enough for a busy day.',
  },
]

export const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug)

// Every mehndi photo, in display order, with its category.
const MEHNDI = new Set(CATEGORIES.map((c) => c.slug))
export const GALLERY = Object.entries(images)
  .filter(([, m]) => MEHNDI.has(m.cat))
  .map(([slug, m]) => ({ slug, category: m.cat, alt: m.alt, w: m.w, h: m.h }))

export const imagesIn = (category) => GALLERY.filter((g) => g.category === category)
