import { useContent } from '../content/context.js'
import { shownSections } from '../lib/sections.js'
import { brandOf } from '../lib/brands.js'
import { NAV_ICONS } from '../lib/iconFor.js'
import { webUrl } from '../lib/url.js'
import Avatar from './Avatar.jsx'
import Backdrop from './Backdrop.jsx'
import BrandIcon from './BrandIcon.jsx'
import Icon from './Icon.jsx'

export default function Footer({ lang, home }) {
  const content = useContent()
  const { contact, profile, projectsText, ui } = content
  const t = ui[lang]
  const to = (id) => (home ? `#${id}` : `/#${id}`)
  const elsewhere = [
    webUrl(profile.github) && { href: profile.github, label: contact[lang].github, icon: <BrandIcon brand={brandOf('github')} /> },
    webUrl(profile.linkedin) && { href: profile.linkedin, label: contact[lang].linkedin, icon: <Icon name="network" /> },
    profile.email && { href: `mailto:${profile.email}`, label: contact[lang].email, icon: <Icon name="mail" /> },
  ].filter(Boolean)

  return (
    <footer className="footer tone-b backdrop-host">
      <Backdrop variant="light" />
      <div className="wrap footer__grid">
        <div className="footer__about">
          <a className="brand" href={home ? '#top' : '/'}><Avatar /><span>{profile.name[lang]}</span></a>
          <p>{profile.title[lang]}</p>
        </div>
        <nav aria-label={profile.name[lang]}>
          <p className="eyebrow" aria-hidden="true"><span>{t.menu}</span></p>
          <ul>
            {shownSections(content).map((id) => <li key={id}><a href={to(id)}><Icon name={NAV_ICONS[id]} />{t.nav[id]}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="eyebrow"><span>{contact[lang].label}</span></p>
          <ul>
            {elsewhere.map((link) => (
              <li key={link.href}>
                <a href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{link.icon}{link.label}</a>
              </li>
            ))}
            <li><a href="/projects"><Icon name="grid" />{projectsText[lang].viewAll}</a></li>
          </ul>
        </div>
        <p className="footer__year">© {new Date().getFullYear()} {profile.name[lang]}</p>
      </div>
    </footer>
  )
}
