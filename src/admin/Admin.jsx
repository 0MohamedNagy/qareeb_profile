import { useEffect, useState } from 'react'
import { cms, isConfigured } from '../lib/cms.js'
import { useTheme } from '../lib/prefs.js'
import Editor from './Editor.jsx'
import Reauth from './Reauth.jsx'
import SignIn from './SignIn.jsx'
import { S } from './strings.js'
import TopBar from './TopBar.jsx'
import './admin.css'

export default function Admin() {
  const [theme, toggleTheme] = useTheme()
  const [session, setSession] = useState(cms.getSession)
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const userId = session?.userId
  const loaded = result?.status === 'ok'

  // The dashboard is Arabic whatever language the visitor chose on the site.
  useEffect(() => {
    document.documentElement.lang = 'ar'
    document.documentElement.dir = 'rtl'
    document.title = S.title
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  useEffect(
    () =>
      cms.onAuthChange((next) => {
        setSession(next)
        // A loaded editor stays open (with a sign-in box over it); anything else starts again.
        if (!next) setResult((old) => (old?.status === 'ok' ? old : null))
      }),
    [],
  )

  useEffect(() => {
    if (!userId || loaded) return undefined
    let alive = true
    cms.getAll().then((next) => {
      if (alive && next.status !== 'unauthenticated') setResult(next)
    })
    return () => {
      alive = false
    }
  }, [userId, attempt, loaded])

  const signOut = async () => {
    setResult(null)
    await cms.signOut()
  }

  const retry = () => {
    setResult(null)
    setAttempt((n) => n + 1)
  }

  if (loaded) {
    return (
      <div className="admin tone-a">
        <Editor initial={result.data} theme={theme} onTheme={toggleTheme} onSignOut={signOut} />
        {!session && <Reauth />}
      </div>
    )
  }

  let screen
  if (!isConfigured()) {
    screen = <Gate {...S.gate.not_configured} />
  } else if (!session) {
    screen = <SignIn />
  } else if (result) {
    const copy = S.gate[result.status] ?? { ...S.gate.other, text: S.status[result.status] ?? S.status.server }
    screen = <Gate {...copy} onRetry={retry} />
  } else {
    screen = <p role="status">{S.loading}</p>
  }

  return (
    <div className="admin tone-a">
      <TopBar theme={theme} onTheme={toggleTheme} onSignOut={session ? signOut : undefined} />
      <main className="gate">{screen}</main>
    </div>
  )
}

function Gate({ title, text, onRetry }) {
  return (
    <div className="signin" role="alert">
      <h1>{title}</h1>
      <p>{text}</p>
      {onRetry && <button type="button" className="button button--solid" onClick={onRetry}>{S.retry}</button>}
    </div>
  )
}
