import { useEffect, useRef } from 'react'
import { useContent } from '../content/context.js'
import { lockScroll } from '../lib/smooth.js'
import { shortUrl, webUrl } from '../lib/url.js'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import ProjectCover from './ProjectCover.jsx'

/** Native modal dialog: focus is trapped, Escape closes, and focus returns to the opening card. */
export default function ProjectDialog({ project, lang, onClose }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const item = project[lang]
  const ref = useRef(null)
  const links = (project.links ?? []).filter((link) => webUrl(link.url))

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    return lockScroll()
  }, [])

  const close = () => ref.current.close()

  return (
    // Clicking the backdrop is a mouse shortcut; Escape and the button cover the keyboard.
    <dialog
      ref={ref}
      className="dialog tone-a"
      aria-labelledby="dialog-title"
      data-lenis-prevent
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="dialog__panel">
        <button type="button" className="tool dialog__close" aria-label={t.close} onClick={close}>
          <Icon name="close" />
        </button>
        <ProjectCover project={project} />
        <div className="dialog__body">
          {item.category && <p className="label">{item.category}</p>}
          <h3 id="dialog-title" className="titled">
            <Picture className="glyph" src={project.icon} />
            {item.title}
          </h3>
          {item.summary && <p>{item.summary}</p>}
          {item.features?.some(Boolean) && (
            <>
              <h4>{t.features}</h4>
              <ul className="ticks">{item.features.filter(Boolean).map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </>
          )}
          {project.stack?.some(Boolean) && (
            <>
              <h4>{t.stack}</h4>
              <ul className="tags" dir="ltr">{project.stack.filter(Boolean).map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </>
          )}
          {links.length > 0 && (
            <ul className="actions dialog__links">
              {links.map((link) => (
                <li key={link.url}>
                  <a className="button button--small" href={link.url} target="_blank" rel="noreferrer">
                    <bdi>{link.label || shortUrl(link.url)}</bdi>
                    <Icon name="out" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  )
}
