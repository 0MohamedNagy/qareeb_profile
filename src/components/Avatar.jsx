import { useState } from 'react'
import { useContent } from '../content/context.js'
import { imageUrl } from '../lib/url.js'
import Mark from './Mark.jsx'

/** His face beside his name; the old mark when there is no picture (or it fails to load). */
export default function Avatar() {
  const url = imageUrl(useContent().profile.avatar)
  const [failed, setFailed] = useState('')
  if (!url || failed === url) return <Mark />
  return <img className="avatar" src={url} alt="" width="40" height="40" decoding="async" onError={() => setFailed(url)} />
}
