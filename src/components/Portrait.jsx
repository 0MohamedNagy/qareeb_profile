import { useState } from 'react'
import { imageUrl } from '../lib/url.js'

// First letter of up to two words: "Mohamed Nagy" -> "MN", «محمد ناجي» -> «م ن».
const initials = (name, lang) =>
  name.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0]).join(lang === 'ar' ? '‌ ' : '')

/** The photo in a layered frame; a drawn monogram when there is no photo (or it fails to load). */
export default function Portrait({ photo, name, lang }) {
  const url = imageUrl(photo)
  const [failed, setFailed] = useState('')
  const show = url && failed !== url
  return (
    <figure className="portrait">
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <div className="portrait__frame">
        {show ? (
          <img src={url} alt={name} loading="lazy" decoding="async" onError={() => setFailed(url)} />
        ) : (
          <div className="monogram" aria-hidden="true">
            <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" focusable="false">
              {[0, 1, 2, 3, 4].map((n) => <path key={n} d={`M150 ${150 + n * 34}l150 70-150 70-150-70z`} />)}
              <circle cx="150" cy="150" r="96" />
              <circle cx="150" cy="150" r="118" />
              <circle className="monogram__sun" cx="246" cy="64" r="17" />
            </svg>
            <span>{initials(name, lang)}</span>
          </div>
        )}
      </div>
    </figure>
  )
}
