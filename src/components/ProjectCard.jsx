import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { categoryIcon } from '../lib/iconFor.js'
import { accentStyle, textOf } from '../lib/projects.js'
import Icon from './Icon.jsx'
import Mockup from './Mockup.jsx'
import Picture from './Picture.jsx'

export function Concept({ project, lang }) {
  const { projectsText } = useContent()
  if (!project.concept) return null
  return <span className="concept">{projectsText[lang].concept || (lang === 'ar' ? 'نموذج تصوّري' : 'Concept')}</span>
}

export default function ProjectCard({ project, lang, index = 0, level: Heading = 'h3' }) {
  const ref = useReveal()
  const category = textOf(project, lang, 'category')
  const summary = textOf(project, lang, 'summary')
  return (
    <li className="reveal" ref={ref} style={{ '--i': index % 3 }}>
      <article className="card" style={accentStyle(project)} data-tilt="">
        <div className="card__media">
          <Mockup project={project} lang={lang} />
        </div>
        <div className="card__top">
          <span className="card__num" aria-hidden="true" dir="ltr">{project.number}</span>
          <Concept project={project} lang={lang} />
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
