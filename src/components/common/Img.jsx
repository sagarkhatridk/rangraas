import images from '../../data/images.json'

const BASE = import.meta.env.BASE_URL

export const imgUrl = (slug, small = false) => `${BASE}images/${slug}${small ? '-sm' : ''}.jpg`
export const imgMeta = (slug) => images[slug]

/**
 * Responsive photo from public/images. Width and height come from images.json so the layout never shifts.
 * `sizes` should describe how wide the image is drawn; it decides between the 800 and 1600 px files.
 */
export default function Img({ slug, alt, sizes = '100vw', className = '', eager = false, style, ...rest }) {
  const meta = images[slug]
  if (!meta) throw new Error(`Unknown image: ${slug}`)
  return (
    <img
      src={imgUrl(slug, true)}
      srcSet={`${imgUrl(slug, true)} 800w, ${imgUrl(slug)} 1600w`}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt ?? meta.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      className={`block h-full w-full object-cover ${className}`}
      style={style}
      {...rest}
    />
  )
}
