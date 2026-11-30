import { imageUrl } from '../lib/url.js'
import Picture from './Picture.jsx'
import ProjectArt from './ProjectArt.jsx'

/** The project's cover image, or its generated art when it has none. */
export default function ProjectCover({ project }) {
  return imageUrl(project.cover) ? (
    <Picture className="art art--cover" src={project.cover} />
  ) : (
    <ProjectArt seed={String(project.id)} />
  )
}
