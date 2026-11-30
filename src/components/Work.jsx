import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { listProjects } from '../lib/projects.js'
import { sectionNumber } from '../lib/sections.js'
import { webUrl } from '../lib/url.js'
import { brandOf } from '../lib/brands.js'
import Backdrop from './Backdrop.jsx'
import BrandIcon from './BrandIcon.jsx'
import Icon from './Icon.jsx'
import ProjectCard from './ProjectCard.jsx'
import SectionHead from './SectionHead.jsx'

/** Shown while there is nothing to list. */
function Empty({ lang }) {
  const { contact, profile, projectsText } = useContent()
  return (
    <div className="empty">
      <p>{projectsText[lang].empty}</p>
      {webUrl(profile.github) && (
        <a className="button" href={profile.github} target="_blank" rel="noreferrer">
          <BrandIcon brand={brandOf('github')} />{contact[lang].github}<Icon name="out" />
        </a>
      )}
    </div>
  )
}

export default function Work({ lang }) {
  const content = useContent()
  const t = content.projectsText[lang]
  const list = listProjects(content)
  const more = useReveal()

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
            <ul className="cards cards--featured">
              {list.slice(0, 3).map((project, index) => (
                <ProjectCard key={project.slug} project={project} lang={lang} index={index} />
              ))}
            </ul>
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
