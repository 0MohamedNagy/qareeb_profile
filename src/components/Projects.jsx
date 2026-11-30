import { useState } from 'react'
import { useContent } from '../content/context.js'
import { useReveal } from '../lib/motion.js'
import { webUrl } from '../lib/url.js'
import Icon from './Icon.jsx'
import Picture from './Picture.jsx'
import ProjectCover from './ProjectCover.jsx'
import ProjectDialog from './ProjectDialog.jsx'
import SectionHead from './SectionHead.jsx'

function Card({ project, lang, index, onOpen }) {
  const { projectsText } = useContent()
  const item = project[lang]
  const ref = useReveal()
  return (
    <li className="reveal" ref={ref} style={{ '--i': index % 2 }}>
      <article className="card">
        <ProjectCover project={project} />
        <div className="card__body">
          {item.category && <p className="label">{item.category}</p>}
          <h3 className="titled">
            <Picture className="glyph" src={project.icon} />
            {item.title}
          </h3>
          {item.summary && <p>{item.summary}</p>}
          <button type="button" className="card__open" aria-haspopup="dialog" onClick={onOpen}>
            {projectsText[lang].more}
            <span className="sr-only">: {item.title}</span>
            <Icon name="arrow" />
          </button>
        </div>
      </article>
    </li>
  )
}

/** Shown while the list is empty: a drawing-board of screens still to come. */
function Empty({ lang }) {
  const { contact, profile, projectsText } = useContent()
  const ref = useReveal()
  return (
    <div className="empty reveal" ref={ref}>
      <svg className="empty__art" viewBox="0 0 480 280" aria-hidden="true" focusable="false">
        <ellipse className="empty__orbit" cx="240" cy="146" rx="212" ry="86" />
        {[
          { x: 92, y: 62, turn: -12 },
          { x: 306, y: 62, turn: 12 },
          { x: 195, y: 30, turn: 0 },
        ].map(({ x, y, turn }, i) => (
          <g key={x} transform={`rotate(${turn} ${x + 45} ${y + 100})`}>
            <g className={`empty__phone empty__phone--${i}`}>
              <rect className="empty__frame" x={x} y={y} width="90" height="188" rx="18" />
              <path className="empty__lines" d={`M${x + 32} ${y + 14}h26M${x + 16} ${y + 44}h40M${x + 16} ${y + 58}h26`} />
              <rect className="empty__block" x={x + 14} y={y + 78} width="62" height="48" rx="9" />
              <path className="empty__lines" d={`M${x + 16} ${y + 146}h58M${x + 16} ${y + 162}h36`} />
            </g>
          </g>
        ))}
        <circle className="empty__spark" cx="240" cy="232" r="22" />
        <path className="empty__plus" d="M240 222v20M230 232h20" />
      </svg>
      <p className="empty__text">{projectsText[lang].empty}</p>
      {webUrl(profile.github) && (
        <a className="button" href={profile.github} target="_blank" rel="noreferrer">
          {contact[lang].github}<Icon name="out" />
        </a>
      )}
    </div>
  )
}

export default function Projects({ lang }) {
  const { projects, projectsText } = useContent()
  const t = projectsText[lang]
  const [openId, setOpenId] = useState(null)
  const open = projects.find((project) => project.id === openId)

  return (
    <section className="section work tone-a" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead id="work-title" label={t.label} title={t.title} />
        {projects.length === 0 ? (
          <Empty lang={lang} />
        ) : (
          <ul className="cards">
            {projects.map((project, index) => (
              <Card key={project.id} project={project} lang={lang} index={index} onOpen={() => setOpenId(project.id)} />
            ))}
          </ul>
        )}
      </div>
      {open && <ProjectDialog project={open} lang={lang} onClose={() => setOpenId(null)} />}
    </section>
  )
}
