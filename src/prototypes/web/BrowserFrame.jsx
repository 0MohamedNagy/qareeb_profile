// The browser window both web demos are drawn in.
import { accentOf, onAccent } from '../../lib/projects.js'
import Icon from './Icon.jsx'
import './web.css'

export default function BrowserFrame({ lang, accent, label, url, className, children }) {
  const color = accentOf(accent ?? '#0f6b57')
  const on = onAccent(color)
  return (
    <div className={`wb ${className}`} dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang} role="region" aria-label={label}
      style={{ '--c': color, '--on-c': on, '--text-c': `color-mix(in srgb, ${color} ${on === '#ffffff' ? 86 : 45}%, #000)`, '--deep': on === '#ffffff' ? `color-mix(in srgb, ${color} 58%, #03100d)` : color }}>
      <div className="wb__chrome" aria-hidden="true">
        <span className="wb__dots"><i /><i /><i /></span>
        <span className="wb__url" dir="ltr"><Icon name="lock" />{url}</span>
        <span className="wb__spacer" />
      </div>
      <div className="wb__view">{children}</div>
    </div>
  )
}

/** The wholesaler's mark: three stacked cartons. */
export const Logo = () => (
  <svg className="wb-logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <rect width="32" height="32" rx="10" />
    <path d="M7 17h8.500v8H7zM16.500 17H25v8h-8.500zM11.800 7.500h8.400V16h-8.400z" />
    <path className="wb-logo__tape" d="M10 17v3h2.500v-3zM19.500 17v3H22v-3zM14.800 7.500v3h2.400v-3z" />
  </svg>
)
