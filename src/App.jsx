import { useEffect } from 'react'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import ContactDock from './components/ContactDock.jsx'
import PointerEffects from './components/PointerEffects.jsx'
import { useContent } from './content/context.js'
import { useLanguage, useTheme } from './lib/prefs.js'
import { listProjects } from './lib/projects.js'
import { useRouter } from './lib/router.js'
import { useSmoothScroll } from './lib/smooth.js'
import CaseStudy from './pages/CaseStudy.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import { pageMeta } from '../scripts/meta.js'

/** Sets one attribute of a head tag, adding the tag when this page's HTML lacks it. Empty removes it. */
function headTag(selector, create, attribute, value) {
  let tag = document.head.querySelector(selector)
  if (!value) return tag?.remove()
  if (!tag) {
    tag = document.createElement(create[0])
    tag.setAttribute(create[1], create[2])
    document.head.appendChild(tag)
  }
  tag.setAttribute(attribute, value)
}

const metaTag = (attribute, key, value) =>
  headTag(`meta[${attribute}="${key}"]`, ['meta', attribute, key], 'content', value)

export default function App({ ready = true }) {
  const content = useContent()
  const { profile, ui } = content
  const [lang, toggleLang] = useLanguage()
  const [theme, toggleTheme] = useTheme()
  useSmoothScroll()
  const route = useRouter()
  const list = listProjects(content)
  const project = route.name === 'project' ? list.find((item) => item.slug === route.slug) : null
  const home = route.name === 'home'

  const meta = pageMeta(content, lang, route.name === 'project' && !project ? 'notFound' : route.name, project)
  // While saved content is still loading, the address may belong to a project that is on its way.
  const missing = !home && route.name !== 'projects' && !project && ready
  const title = missing ? `${ui[lang].notFound} | ${profile.name[lang]}` : meta.title
  const waiting = route.name === 'project' && !project && !ready
  const { description, url, image, imageAlt } = meta

  useEffect(() => {
    document.title = title
    metaTag('name', 'description', description)
    // Leave the tags that came with the page until the project is known.
    if (waiting) return
    headTag('link[rel="canonical"]', ['link', 'rel', 'canonical'], 'href', url)
    metaTag('property', 'og:title', title)
    metaTag('property', 'og:description', description)
    metaTag('property', 'og:url', url)
    metaTag('property', 'og:image', image)
    metaTag('property', 'og:image:alt', imageAlt)
  }, [title, description, url, image, imageAlt, waiting])

  // Text lengths changed: let the scroll effects measure again.
  useEffect(() => {
    window.dispatchEvent(new Event('resize'))
  }, [lang, content])

  let page
  if (home) page = <Home lang={lang} />
  else if (route.name === 'projects') page = <ProjectsPage lang={lang} />
  else if (project) page = <CaseStudy key={project.slug} project={project} list={list} lang={lang} />
  else page = <NotFound lang={lang} loading={route.name === 'project' && !ready} />

  return (
    <>
      <a className="skip" href="#main">{ui[lang].skip}</a>
      <PointerEffects />
      <Header lang={lang} theme={theme} onLang={toggleLang} onTheme={toggleTheme} home={home} />
      <main id="main" tabIndex={-1}>{page}</main>
      <Footer lang={lang} home={home} />
      <ContactDock lang={lang} home={home} />
      <BackToTop lang={lang} />
    </>
  )
}
