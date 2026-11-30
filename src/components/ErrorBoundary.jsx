import { Component } from 'react'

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
