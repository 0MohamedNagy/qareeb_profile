import { useState } from 'react'
import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { listProjects } from '../lib/projects.js'
import { sectionNumber } from '../lib/sections.js'
import { imageUrl } from '../lib/url.js'
import { DEMOS, SYSTEMS } from '../prototypes/ids.js'
import Backdrop from './Backdrop.jsx'
import FeatureCard from './FeatureCard.jsx'
import FeatureSlider from './FeatureSlider.jsx'
import Icon from './Icon.jsx'
import ProjectCard from './ProjectCard.jsx'
import SectionHead from './SectionHead.jsx'
import { SystemCard, WebCard } from './SystemCard.jsx'

/** Shown while there is nothing to list. */
function Empty({ lang }) {
  const { projectsText } = useContent()
  return (
    <div className="empty">
      <p>{projectsText[lang].empty}</p>
    </div>
  )
}

const isApp = (project) => DEMOS.includes(project.demo) || project.screens?.some(imageUrl)

/** The real apps first and large; under them our designs, sorted by what kind of work they are. */
export default function Work({ lang }) {
  const content = useContent()
  const t = content.projectsText[lang]
  const list = listProjects(content)
  const more = useReveal()
  const [kind, setKind] = useState('mobile')
  const featured = list.filter((project) => !project.concept && project.screens?.some(imageUrl)).slice(0, 3)
  const rest = list.filter((project) => !featured.includes(project))
  const system = list.find((project) => SYSTEMS.includes(project.demo))
  const apps = rest.filter(isApp)
  // Without a whole system among the projects there is nothing to filter between.
  const kinds = system && apps.length ? [['mobile', 'phone'], ['web', 'globe'], ['whole', 'layers']] : []
  const shown = kinds.length ? kind : ''

  return (
    <section className="section work tone-b backdrop-host" id="work" aria-labelledby="work-title">
      <Backdrop variant="light" />
      <div className="wrap">
        <SectionHead id="work-title" number={sectionNumber(content, 'work')} label={t.label} title={t.title}
          lead={list.some((project) => project.concept) ? t.conceptNote : ''} />
        {list.length === 0 ? (
          <Empty lang={lang} />
        ) : (
          <>
            {featured.length > 1 ? <FeatureSlider projects={featured} lang={lang} />
              : featured.map((project) => <FeatureCard key={project.slug} project={project} lang={lang} />)}
            {kinds.length > 0 && (
              <div className="work__kinds" role="group" aria-label={t.kinds}>
                {kinds.map(([id, icon]) => (
                  <button type="button" key={id} aria-pressed={shown === id} onClick={() => setKind(id)}>
                    <Icon name={icon} />{t[id]}
                  </button>
                ))}
              </div>
            )}
            {shown === 'web' ? (
              <ul className="webcards" key="web">
                {['site', 'dashboard'].map((view, index) => <WebCard key={view} project={system} view={view} lang={lang} index={index} />)}
              </ul>
            ) : shown === 'whole' ? (
              <SystemCard project={system} lang={lang} />
            ) : (
              <ul className={kinds.length ? 'cards cards--row' : 'cards'} key={shown}>
                {(kinds.length ? apps : rest.slice(0, 6)).map((project, index) => (
                  <ProjectCard key={project.slug} project={project} lang={lang} index={index} />
                ))}
              </ul>
            )}
            <div className="work__more reveal" ref={more}>
              <a className="button button--solid" href="/projects">
                <Icon name="grid" />{t.viewAll} <span className="count">{list.length}</span><Icon name="arrow" />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
