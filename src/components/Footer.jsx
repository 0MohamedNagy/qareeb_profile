import { useContent } from '../content/context.js'
import { SECTIONS } from '../lib/sections.js'
import { webUrl } from '../lib/url.js'
import Mark from './Mark.jsx'

export default function Footer({ lang, home }) {
  const { contact, profile, ui } = useContent()
  const t = ui[lang]
  return (
    <footer className="footer tone-a">
      <div className="wrap footer__grid">
        <div>
          <a className="brand" href={home ? '#top' : '/'}><Mark /><span>{profile.name[lang]}</span></a>
          <p>{profile.title[lang]}</p>
        </div>
        <nav aria-label={profile.name[lang]}>
          <ul>
            {SECTIONS.map((id) => <li key={id}><a href={home ? `#${id}` : `/#${id}`}>{t.nav[id]}</a></li>)}
            {webUrl(profile.github) && (
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">{contact[lang].github}</a>
              </li>
            )}
          </ul>
        </nav>
        <p className="footer__year">© {new Date().getFullYear()} {profile.name[lang]}</p>
      </div>
    </footer>
  )
}
