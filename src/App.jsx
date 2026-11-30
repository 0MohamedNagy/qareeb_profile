import { useEffect } from 'react'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Intro from './components/Intro.jsx'
import PointerEffects from './components/PointerEffects.jsx'
import { useContent } from './content/context.js'
import { useLanguage, useTheme } from './lib/prefs.js'
import { listProjects, textOf } from './lib/projects.js'
import { useRouter } from './lib/router.js'
import { useSmoothScroll } from './lib/smooth.js'
import CaseStudy from './pages/CaseStudy.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'

export default function App({ ready = true }) {
  const content = useContent()
  const { hero, profile, projectsText, ui } = content
  const [lang, toggleLang] = useLanguage()
  const [theme, toggleTheme] = useTheme()
  useSmoothScroll()
  const route = useRouter()
  const list = listProjects(content)
  const project = route.name === 'project' ? list.find((item) => item.slug === route.slug) : null
  const home = route.name === 'home'

  const name = profile.name[lang]
  let title = `${name} | ${profile.title[lang]}`
  let description = hero[lang].lead
  if (route.name === 'projects') title = `${projectsText[lang].allTitle} | ${name}`
  else if (project) {
    title = `${textOf(project, lang, 'title')}${project.concept ? ` (${projectsText[lang].concept})` : ''} | ${name}`
    description = textOf(project, lang, 'summary') || description
  } else if (!home && ready) title = `${ui[lang].notFound} | ${name}`

  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])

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
      <Intro lang={lang} />
      <PointerEffects />
      <Header lang={lang} theme={theme} onLang={toggleLang} onTheme={toggleTheme} home={home} />
      <main id="main" tabIndex={-1}>{page}</main>
      <Footer lang={lang} home={home} />
      <BackToTop lang={lang} />
    </>
  )
}
