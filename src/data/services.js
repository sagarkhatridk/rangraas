// No prices: RANGRAAS is fictional, so every service is "Enquire for pricing".
export const SERVICES = [
  {
    slug: 'bridal-mehndi',
    title: 'Bridal Mehndi',
    hindi: 'दुल्हन की मेहंदी',
    image: 'bridal-gold',
    gallery: ['bridal-rings', 'bridal-pink', 'feet-marigold', 'bridal-ring-detail'],
    short: 'Full hands, arms and feet, designed around your story and your outfit.',
    description:
      'The centrepiece of the wedding. We plan the design with you in advance, from the coverage and style to any initials, portraits or symbols you want hidden in the pattern, and then create it on the day before your celebration.',
    includes: [
      'A design consultation before the wedding',
      'Hands and arms, front and back, up to the coverage you choose',
      'Feet and ankles',
      'Personal motifs, initials or symbols worked into the design',
      'Aftercare guidance for the deepest colour',
    ],
  },
  {
    slug: 'engagement-mehndi',
    title: 'Engagement Mehndi',
    hindi: 'सगाई',
    image: 'indo-bangles',
    gallery: ['indo-bold', 'bridal-sari', 'bridal-handhold', 'raj-palm'],
    short: 'Elegant designs that frame the ring, lighter than full bridal work.',
    description:
      'An engagement design keeps the focus on the hands and the ring. We usually suggest Indo-Arabic or semi-bridal coverage: detailed enough to photograph beautifully, light enough to finish in one sitting.',
    includes: [
      'A short design discussion',
      'Hands front and back, to the wrist or mid-arm',
      'A design planned around the ring finger',
      'Aftercare guidance',
    ],
  },
  {
    slug: 'wedding-guest-mehndi',
    title: 'Wedding Guest Mehndi',
    hindi: 'मेहमानों की मेहंदी',
    image: 'festive-palms',
    gallery: ['minimal-palm', 'arabic-teal', 'festive-rounds', 'trad-palms-blue'],
    short: 'Quick, pretty designs for family and friends at the mehndi function.',
    description:
      'For the family, the bridesmaids and the guests. A choice of quick designs that look lovely and keep the queue moving, so everyone gets mehndi before the music starts.',
    includes: ['A menu of quick designs to choose from', 'One or both hands', 'Planning for the number of guests'],
  },
  {
    slug: 'festive-mehndi',
    title: 'Festive Mehndi',
    hindi: 'त्योहार',
    image: 'festive-marigold',
    gallery: ['festive-ribbons', 'festive-rounds', 'trad-green', 'festive-ritual'],
    short: 'Teej, Karva Chauth, Eid, Diwali: designs for every celebration.',
    description:
      'Festival designs made for the season, from round mandalas for Karva Chauth to bright, joyful patterns for Teej, Eid and Diwali.',
    includes: ['Seasonal design ideas', 'One or both hands', 'Group bookings for families'],
  },
  {
    slug: 'baby-shower-mehndi',
    title: 'Baby Shower Mehndi',
    hindi: 'गोद भराई',
    image: 'minimal-roses',
    gallery: ['minimal-mandala', 'arabic-wood', 'minimal-palm', 'trad-palms-white'],
    short: 'Gentle designs for the godh bharai, with motifs chosen for the occasion.',
    description:
      'Soft, meaningful designs for the godh bharai. We keep sittings short and comfortable, and can include motifs that celebrate the new arrival.',
    includes: ['Comfortable, shorter sittings', 'Occasion-specific motifs', 'Designs for the mother-to-be and guests'],
  },
  {
    slug: 'special-occasion-mehndi',
    title: 'Special Occasion Mehndi',
    hindi: 'ख़ास मौके',
    image: 'arabic-trail',
    gallery: ['arabic-trail', 'indo-shade', 'raj-orange', 'trad-olive'],
    short: 'Anniversaries, birthdays, photo shoots and any moment worth marking.',
    description:
      'For anniversaries, birthdays, shoots and any day that deserves something special. Tell us the occasion and we will suggest a style that suits it.',
    includes: ['A design suggestion for your occasion', 'Hands, feet or both', 'Flexible coverage'],
  },
  {
    slug: 'group-mehndi',
    title: 'Group Mehndi Services',
    hindi: 'सामूहिक',
    image: 'decor-ceremony',
    gallery: ['trad-carpet', 'festive-palms', 'bridal-open-palms', 'trad-green-silk'],
    short: 'Several artists for large functions, so every guest is looked after.',
    description:
      'For large mehndi functions and festivals. We plan the team and timing around your guest list so that everyone is looked after, without long waits.',
    includes: ['Planning around your guest list', 'More than one artist where needed', 'A mix of quick and detailed designs'],
  },
]

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug)
