import { lazy, useRef } from 'react'
import { useNear } from '../lib/motion.js'
import { accentOf, textOf } from '../lib/projects.js'
import { imageUrl } from '../lib/url.js'
import { DEMOS } from '../prototypes/ids.js'
import { DemoBoundary } from './ErrorBoundary.jsx'
import ProjectArt from './ProjectArt.jsx'

const Prototype = lazy(() => import('../prototypes/index.jsx'))

/** The picture on a card: cover, else first screenshot, else a still of the prototype, else art. */
export default function Mockup({ project, lang }) {
  const ref = useRef(null)
  const near = useNear(ref)
  const cover = imageUrl(project.cover)
  const shot = project.screens?.map(imageUrl).find(Boolean)

  let picture
  if (cover) picture = <img className="mockup__cover" src={cover} alt="" loading="lazy" decoding="async" />
  else if (shot) picture = <div className="mockup__phone shot"><img src={shot} alt="" loading="lazy" decoding="async" /></div>
  else if (DEMOS.includes(project.demo)) {
    picture = near && (
      <div className="mockup__phone">
        <DemoBoundary key={project.demo} lang={lang} instead={<ProjectArt seed={String(project.id)} />}>
          <Prototype demo={project.demo} lang={lang} accent={accentOf(project.accent)} name={textOf(project, lang, 'title')} />
        </DemoBoundary>
      </div>
    )
  } else picture = <ProjectArt seed={String(project.id)} />

  return <div className="mockup" ref={ref} aria-hidden="true" inert>{picture}</div>
}
