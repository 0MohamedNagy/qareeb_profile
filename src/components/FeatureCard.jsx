import { useContent } from '../content/context.js'
import { categoryIcon } from '../lib/iconFor.js'
import { useReveal } from '../lib/motion.js'
import { accentStyle, textOf } from '../lib/projects.js'
import { imageUrl } from '../lib/url.js'
import Icon from './Icon.jsx'

/** A real app, shown large: what it is on one side, its screens on the other. */
export default function FeatureCard({ project, lang }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const ref = useReveal()
  const title = textOf(project, lang, 'title')
  const category = textOf(project, lang, 'category')
  const summary = textOf(project, lang, 'summary')
  const role = textOf(project, lang, 'role')
  const shots = project.screens.filter(imageUrl).slice(0, 3)

  return (
    <article className="feature card-link reveal" ref={ref} style={accentStyle(project)}>
      <div className="feature__body">
        <p className="feature__chips">
          {project.builtin && <span className="card__mine"><Icon name="check" />{t.mine}</span>}
          {category && <span className="card__chip"><Icon name={categoryIcon(project.en?.category, project.ar?.category)} />{category}</span>}
        </p>
        <h3><a href={`/projects/${encodeURIComponent(project.slug)}`}><bdi>{title}</bdi></a></h3>
        {summary && <p>{summary}</p>}
        {role && <p className="feature__role"><Icon name="user" />{role}</p>}
        <span className="button button--solid button--lead" aria-hidden="true">{t.open}<i><Icon name="arrow" /></i></span>
      </div>
      <div className="feature__media" data-shared="" aria-hidden="true">
        {shots.map((url) => <img key={url} src={url} alt="" loading="lazy" decoding="async" />)}
      </div>
    </article>
  )
}
