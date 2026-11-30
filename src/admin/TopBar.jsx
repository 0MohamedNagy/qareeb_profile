import Icon from '../components/Icon.jsx'
import Mark from '../components/Mark.jsx'
import { S } from './strings.js'

export default function TopBar({ theme, onTheme, onSignOut }) {
  return (
    <header className="topbar">
      <span className="brand"><Mark /><span>{S.title}</span></span>
      <a className="button button--small" href="/" target="_blank" rel="noreferrer">{S.siteLink}</a>
      <button type="button" className="tool" aria-label={S.theme} title={S.theme} onClick={onTheme}>
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
      </button>
      {onSignOut && <button type="button" className="button button--small" onClick={onSignOut}>{S.signOut}</button>}
    </header>
  )
}
