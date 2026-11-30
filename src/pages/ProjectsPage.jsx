import { useState } from 'react'
import Backdrop from '../components/Backdrop.jsx'
import Icon from '../components/Icon.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { useContent } from '../content/context.js'
import { listProjects } from '../lib/projects.js'

export default function ProjectsPage({ lang }) {
  const content = useContent()
  const t = content.projectsText[lang]
  const list = listProjects(content)
  // Our own apps and our own designs; there is nothing to filter while only one kind is listed.
  const split = list.some((project) => project.concept) && list.some((project) => !project.concept)
  const [picked, setPicked] = useState('all')
  const filter = split ? picked : 'all'
  const shown = filter === 'all' ? list : list.filter((project) => Boolean(project.concept) === (filter === 'ours'))
  const filters = [['all', t.all, 'grid'], ['mine', t.mine, 'check'], ['ours', t.ours, 'layers']]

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

        {split && (
          <div className="filters" role="group" aria-label={t.show}>
            {filters.map(([key, name, icon]) => (
              <button key={key} type="button" aria-pressed={filter === key} onClick={() => setPicked(key)}>
                <Icon name={icon} />{name}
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
