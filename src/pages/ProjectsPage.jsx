import { useState } from 'react'
import Backdrop from '../components/Backdrop.jsx'
import Icon from '../components/Icon.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { useContent } from '../content/context.js'
import { categoryIcon } from '../lib/iconFor.js'
import { listProjects, textOf } from '../lib/projects.js'

export default function ProjectsPage({ lang }) {
  const content = useContent()
  const t = content.projectsText[lang]
  const list = listProjects(content)
  // Filter by a language-independent key, so switching language keeps the choice.
  const keyOf = (project) => project.en?.category || project.ar?.category || ''
  const categories = [...new Map(list.filter(keyOf).map((p) => [keyOf(p), textOf(p, lang, 'category')]))]
  const [picked, setPicked] = useState('')
  const filter = categories.some(([key]) => key === picked) ? picked : ''
  const shown = filter ? list.filter((project) => keyOf(project) === filter) : list

  return (
    <section className="page catalogue tone-a backdrop-host" aria-labelledby="page-title">
      <Backdrop variant="network" />
      <div className="wrap">
        <header className="catalogue__head">
          <div>
            <h1 id="page-title">{t.allTitle}</h1>
            {list.some((project) => project.concept) && <p>{t.conceptNote}</p>}
          </div>
          <p className="catalogue__count" role="status">
            <strong>{shown.length}</strong>
            <span>{t.count}</span>
          </p>
        </header>

        {categories.length > 1 && (
          <div className="filters" role="group" aria-label={t.filter}>
            {[['', t.all], ...categories].map(([key, name]) => (
              <button key={key} type="button" aria-pressed={filter === key} onClick={() => setPicked(key)}>
                <Icon name={key ? categoryIcon(key, name) : 'grid'} />{name}
              </button>
            ))}
          </div>
        )}

        {list.length === 0 ? (
          <p className="empty">{t.empty}</p>
        ) : (
          <ul className="cards" key={filter}>
            {shown.map((project, index) => (
              <ProjectCard key={project.slug} project={project} lang={lang} index={index} level="h2" />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
