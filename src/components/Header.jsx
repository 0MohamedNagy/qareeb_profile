import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { NAV_ICONS } from '../lib/iconFor.js'
import { listProjects } from '../lib/projects.js'
import { parsePath } from '../lib/router.js'
import { onScrollFrame } from '../lib/motion.js'
import { lockScroll } from '../lib/smooth.js'
import { useMediaQuery } from '../lib/useMediaQuery.js'
import { SECTIONS, shownSections } from '../lib/sections.js'
import Icon from './Icon.jsx'
import Avatar from './Avatar.jsx'

export default function Header({ lang, theme, onLang, onTheme, home }) {
  const content = useContent()
  const { profile, ui } = content
  const t = ui[lang]
  const other = lang === 'ar' ? 'en' : 'ar'
  const wide = useMediaQuery('(min-width: 64rem)')
  const [open, setOpen] = useState(false)
  const [floating, setFloating] = useState(false)
  const [passed, setPassed] = useState('')
  const toggle = useRef(null)
  const unlock = useRef(null)
  const menuOpen = open && !wide
  // Away from the home page, the projects pages belong to "work"; a page that does not exist to nothing.
  const route = parsePath(window.location.pathname)
  const known = route.name === 'projects' || (route.name === 'project' && listProjects(content).some((p) => p.slug === route.slug))
  const current = home ? passed : known ? 'work' : ''

  useEffect(
    () =>
      onScrollFrame(() => {
        setFloating(window.scrollY > 24)
        const line = window.innerHeight * 0.4
        const above = SECTIONS.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line)
        setPassed(above.at(-1) ?? '')
      }),
    [home],
  )

  useEffect(() => {
    if (!menuOpen) return undefined
    const behind = document.querySelectorAll('main, .footer, .to-top, .dock, .skip')
    behind.forEach((el) => { el.inert = true })
    const release = lockScroll()
    unlock.current = release
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      behind.forEach((el) => { el.inert = false })
      release()
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  // Make the page usable again before the router handles the click and jumps.
  const close = () => {
    document.querySelectorAll('main, .footer').forEach((el) => { el.inert = false })
    unlock.current?.()
    setOpen(false)
  }

  return (
    <header className="header tone-a" data-floating={floating || menuOpen} data-open={menuOpen}>
      <div className="header__bar">
        <a className="brand" href={home ? '#top' : '/'} onClick={close}>
          <Avatar />
          <span>{profile.name[lang]}</span>
        </a>

        <nav className="nav" id="site-nav" aria-label={t.menu}>
          <ul>
            {shownSections(content).map((id, index) => (
              <li key={id} style={{ '--i': index }}>
                <a href={home ? `#${id}` : `/#${id}`} aria-current={current === id ? 'location' : undefined} onClick={close}>
                  <Icon className="nav__icon" name={NAV_ICONS[id]} />
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__tools">
          <button type="button" className="tool tool--lang" lang={other} aria-label={t.langSwitch} onClick={onLang}>
            <span className="tool__long">{t.langSwitch}</span>
            <span className="tool__short" aria-hidden="true">{other === 'en' ? 'EN' : 'ع'}</span>
          </button>
          <button type="button" className="tool" aria-label={t.theme} title={t.theme} onClick={onTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            ref={toggle}
            type="button"
            className="tool tool--menu"
            aria-label={t.menu}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
