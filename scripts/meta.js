// The title, description and preview image of every page, from the site content. The build writes them
// into one HTML file per route (scripts/seo-plugin.js) and App.jsx keeps them current in the browser.
import { textOf } from '../src/lib/projects.js'

export const SITE = 'https://hawy.tech'
export const SHARE_IMAGE = '/og.jpg'

// The bundled portrait in several widths. `sizes` repeats the widths of .hero__visual in hero.css.
export const PORTRAIT = {
  src: '/portrait.webp',
  srcSet: '/portrait-400.webp 400w, /portrait-600.webp 600w, /portrait-800.webp 800w, /portrait.webp 1086w',
  sizes: [
    '(min-width: 70rem) min(27.92vw, 44.7svh, 34rem)',
    '(min-width: 52rem) min(33vw, 44.7svh, 34rem)',
    '(max-width: 30rem) and (max-height: 42rem) min(50vw, 19svh)',
    '(max-width: 30rem) min(50vw, 22svh)',
    '(max-height: 50rem) min(23rem, 24svh)',
    'min(84.27vw, 23rem, 36svh)',
  ].join(', '),
}

// A bundled project with its own screens has a 1200x630 picture of them beside those screens.
const shareImage = (project) => {
  if (project.builtin && project.screens?.[0]?.startsWith(`/work/${project.slug}/`)) return `/work/${project.slug}/share.jpg`
  return /^https?:\/\/[^\s/]/i.test(project.cover ?? '') ? project.cover : SHARE_IMAGE
}

const absolute = (path) => (path.startsWith('/') ? SITE + path : path)

/** `route` is the router's name for the page. An unknown page has no `url`. */
export function pageMeta({ hero, profile, projectsText }, lang, route, project) {
  const name = profile.name[lang]
  const job = profile.title[lang]
  const lead = hero[lang].lead || ''
  // The home description always names its owner.
  const intro = lead.includes(name) ? lead : [`${name}${lang === 'ar' ? '،' : ','} ${job}.`, lead].filter(Boolean).join(' ')
  const meta = {
    title: `${name} | ${job}`,
    description: intro,
    url: route === 'home' ? `${SITE}/` : '',
    image: SITE + SHARE_IMAGE,
    imageAlt: `${profile.name.en}, ${profile.title.en}`,
  }
  if (route === 'projects') {
    meta.title = `${projectsText[lang].allTitle} | ${name}`
    meta.description = projectsText[lang].conceptNote || intro
    meta.url = `${SITE}/projects`
  } else if (route === 'project' && project) {
    const title = textOf(project, lang, 'title')
    const image = shareImage(project)
    meta.title = `${title} | ${name}`
    meta.description = textOf(project, lang, 'summary') || intro
    meta.url = `${SITE}/projects/${encodeURIComponent(project.slug)}`
    meta.image = absolute(image)
    if (image !== SHARE_IMAGE) meta.imageAlt = title
  }
  return meta
}
