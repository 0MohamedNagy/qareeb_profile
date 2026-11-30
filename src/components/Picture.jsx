import { imageUrl } from '../lib/url.js'

/** An image from the content, or nothing when the address is empty. Decorative unless given alt. */
export default function Picture({ src, alt = '', className }) {
  const url = imageUrl(src)
  return url ? <img className={className} src={url} alt={alt} loading="lazy" decoding="async" /> : null
}
