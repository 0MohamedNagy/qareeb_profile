import { lazy, useState } from 'react'
import { useContent } from '../content/context.js'
import { DemoBoundary } from './ErrorBoundary.jsx'
import Icon from './Icon.jsx'

const Web = lazy(() => import('../prototypes/web/index.jsx'))
const VIEWS = [['site', 'globe'], ['dashboard', 'chart']]

/** The rest of a demo system: the storefront and the dashboard that go with the app. */
export default function WebDemos({ project, lang, title }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  // A link such as /projects/wholesale#dashboard opens that side and scrolls to it.
  const [asked] = useState(() => VIEWS.map(([id]) => id).find((id) => window.location.hash === `#${id}`))
  const [view, setView] = useState(asked ?? 'site')
  return (
    <section className="wrap system" id={asked} aria-labelledby="system-title">
      <div className="system__head">
        <div>
          <h2 id="system-title">{t.system}</h2>
          <p>{t.systemHint}</p>
        </div>
        <div className="system__tabs" role="group" aria-labelledby="system-title">
          {VIEWS.map(([id, icon]) => (
            <button type="button" className="button button--small" key={id} aria-pressed={view === id} onClick={() => setView(id)}>
              <Icon name={icon} />{t[id]}
            </button>
          ))}
        </div>
      </div>
      <div className="system__view">
        <DemoBoundary lang={lang} fallback={<div className="case__wait" />}>
          <Web view={view} lang={lang} accent={project.accent} name={title} />
        </DemoBoundary>
      </div>
    </section>
  )
}
