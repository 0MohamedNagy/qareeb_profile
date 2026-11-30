import { useState } from 'react'
import { imageUrl } from '../lib/url.js'

// First letter of up to two words: "Mohamed Nagy" -> "MN", «محمد ناجي» -> «م ن».
const initials = (name, lang) =>
  name.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0]).join(lang === 'ar' ? '‌ ' : '')

/** The photo standing on the page (best as a transparent cut-out); a monogram when there is no photo (or it fails to load). */
export default function Portrait({ photo, name, lang }) {
  const url = imageUrl(photo)
  const [failed, setFailed] = useState('')
  const show = url && failed !== url
  return (
    <figure className="portrait">
      <div className="portrait__frame">
        {show ? (
          <img src={url} alt={name} width="1086" height="1358" fetchPriority="high" decoding="async" onError={() => setFailed(url)} />
        ) : (
          <div className="monogram" aria-hidden="true">
            <span>{initials(name, lang)}</span>
          </div>
        )}
      </div>
    </figure>
  )
}
