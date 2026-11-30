import { useState } from 'react'
import { useContent } from '../content/context.js'
import Icon from './Icon.jsx'

/**
 * Screenshots first. The live demo is another site, so it loads only when the visitor asks for it.
 */
export default function LiveDemo({ url, title, lang, children }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const [on, setOn] = useState(false)
  return (
    <div className="live">
      {on ? (
        <div className="live__phone shot">
          <iframe src={url} title={title} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" />
        </div>
      ) : children}
      <button type="button" className="button button--solid button--small" onClick={() => setOn(!on)}>
        <Icon name={on ? 'grid' : 'phone'} />{on ? t.liveStop : t.live}
      </button>
    </div>
  )
}
