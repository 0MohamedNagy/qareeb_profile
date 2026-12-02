import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { accentStyle, textOf } from '../lib/projects.js'
import Icon from './Icon.jsx'
import '../styles/trust.css'

// Pictures of the built-in demos (app and web), one per language.
const shot = (project, view, lang) => `/work/${project.demo}/${view}-${lang}.webp`
const page = (project, view = '') => `/projects/${encodeURIComponent(project.slug)}${view && `#${view}`}`

function Window({ project, view, lang }) {
  return (
    <span className="window">
      <img src={shot(project, view, lang)} alt="" width="1200" height="750" loading="lazy" decoding="async" />
    </span>
  )
}

/** One web side of the system: the storefront or the dashboard. */
export function WebCard({ project, view, lang, index }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const ref = useReveal(index % 2 ? 'end' : 'start')
  return (
    <li className="reveal" ref={ref} style={{ '--i': index }}>
      <article className="webcard card-link" style={accentStyle(project)}>
        <div data-shared=""><Window project={project} view={view} lang={lang} /></div>
        <h3><a href={page(project, view)}>{t[view]}: {textOf(project, lang, 'title')}</a></h3>
        {project.concept && <span className="card__ours"><Icon name="bulb" />{t.ours}</span>}
      </article>
    </li>
  )
}

/** The whole system on one card: the app beside its two web sides. */
export function SystemCard({ project, lang }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const ref = useReveal()
  return (
    <article className="whole card-link reveal" ref={ref} style={accentStyle(project)}>
      <div className="whole__body">
        <h3><a href={page(project)}>{textOf(project, lang, 'title')}</a></h3>
        <p>{t.wholeNote}</p>
        {project.concept && <span className="card__ours"><Icon name="bulb" />{t.ours}</span>}
        <span className="button button--solid button--lead" aria-hidden="true">{t.open}<i><Icon name="arrow" /></i></span>
      </div>
      <div className="whole__media" data-shared="" aria-hidden="true">
        <Window project={project} view="dashboard" lang={lang} />
        <Window project={project} view="site" lang={lang} />
        <img className="whole__phone" src={shot(project, 'app', lang)} alt="" width="360" height="731" loading="lazy" decoding="async" />
      </div>
    </article>
  )
}
