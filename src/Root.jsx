import { useEffect, useState } from 'react'
import App from './App.jsx'
import { ContentContext, defaultContent } from './content/context.js'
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
  return (
    <ContentContext value={content ?? defaultContent}>
      <App ready={content !== null} />
    </ContentContext>
  )
}
