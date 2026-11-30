import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { categoryIcon } from '../lib/iconFor.js'
import { accentStyle, textOf } from '../lib/projects.js'
import Icon from './Icon.jsx'
import '../styles/trust.css'
import Mockup from './Mockup.jsx'
import Picture from './Picture.jsx'

export default function ProjectCard({ project, lang, index = 0, level: Heading = 'h3' }) {
  const { projectsText } = useContent()
  const ref = useReveal()
  // A bundled project that is not one of our designs is an app the owner worked on.
  const mine = project.builtin && !project.concept && projectsText[lang].mine
  const category = textOf(project, lang, 'category')
  const summary = textOf(project, lang, 'summary')
  return (
    <li className="reveal" ref={ref} style={{ '--i': index % 3 }}>
      <article className="card card-link" style={accentStyle(project)} data-tilt="">
        <div className="card__media" data-shared="">
          <Mockup project={project} lang={lang} />
        </div>
        <div className="card__top">
          <span className="card__num" aria-hidden="true" dir="ltr">{project.number}</span>
          {mine && <span className="card__mine"><Icon name="check" />{mine}</span>}
          {project.concept && <span className="card__ours"><Icon name="layers" />{projectsText[lang].ours}</span>}
        </div>
        <div className="card__body">
          {category && <span className="card__chip"><Icon name={categoryIcon(project.en?.category, project.ar?.category)} />{category}</span>}
          <Heading className="card__title">
            <Picture className="glyph" src={project.icon} />
            <a href={`/projects/${encodeURIComponent(project.slug)}`}>{textOf(project, lang, 'title')}</a>
          </Heading>
          {summary && <p>{summary}</p>}
          <span className="card__go" aria-hidden="true"><Icon name="arrow" /></span>
        </div>
      </article>
    </li>
  )
}
