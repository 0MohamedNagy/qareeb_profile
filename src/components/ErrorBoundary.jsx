import { Component, Suspense } from 'react'
import { useContent } from '../content/context.js'
import '../styles/trust.css'

class Catch extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.instead : this.props.children
  }
}

// A reload, because browsers and the bundler remember a failed import, so asking again in place
// would not fetch it. Offline, the page is kept as it is.
const retry = () => {
  if (navigator.onLine !== false) window.location.reload()
}

function Failed({ lang }) {
  const { ui } = useContent()
  return (
    <div className="demo-fail" role="alert">
      <p>{ui[lang].demoFailed}</p>
      <button type="button" className="button button--small" onClick={retry}>{ui[lang].retry}</button>
    </div>
  )
}

/**
 * Around a lazily loaded demo: if it cannot be loaded or drawn, only its own place says so.
 * `instead` replaces the message where a button would be of no use (a card's picture).
 */
export function DemoBoundary({ lang, fallback = null, instead, children }) {
  return (
    <Catch instead={instead ?? <Failed lang={lang} />}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </Catch>
  )
}

/** If rendering fails, offer a reload instead of leaving a blank page. */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="crash" role="alert">
        <p>حدث خطأ غير متوقع.</p>
        <p lang="en" dir="ltr">Something went wrong.</p>
        <button type="button" className="button" onClick={() => window.location.reload()}>إعادة التحميل · Reload</button>
      </div>
    )
  }
}
