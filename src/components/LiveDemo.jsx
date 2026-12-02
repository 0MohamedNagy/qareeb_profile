import { useState } from 'react'
import { useContent } from '../content/context.js'

/** The app itself, shown in place at phone width so it can be browsed right on the page. */
export default function LiveDemo({ url, title, lang }) {
  const { projectsText } = useContent()
  const [ready, setReady] = useState(false)
  return (
    <div className="live">
      <div className="live__view" data-ready={ready}>
        {!ready && <p role="status">{projectsText[lang].loading}</p>}
        <iframe src={url} title={title} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" onLoad={() => setReady(true)} />
      </div>
    </div>
  )
}
