import { useEffect, useMemo, useState } from 'react'
import App from './App.jsx'
import { ContentContext, defaultContent } from './content/context.js'
import { isolateNumbers } from './lib/bidi.js'
import { loadContent } from './lib/cms.js'

// Shows the built-in content at once, then swaps in what was saved from the dashboard.
export default function Root() {
  const [content, setContent] = useState(null)
  useEffect(() => {
    let alive = true
    loadContent().then((remote) => alive && setContent(remote))
    return () => {
      alive = false
    }
  }, [])
  const shown = useMemo(() => isolateNumbers(content ?? defaultContent), [content])
  return (
    <ContentContext value={shown}>
      <App ready={content !== null} />
    </ContentContext>
  )
}
