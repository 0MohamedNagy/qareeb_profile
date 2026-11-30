import { useEffect } from 'react'
import About from './components/About.jsx'
import BackToTop from './components/BackToTop.jsx'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import { useContent } from './content/context.js'
import { useLanguage, useTheme } from './lib/prefs.js'
import { useSmoothScroll } from './lib/smooth.js'

export default function App() {
  const { hero, profile, ui } = useContent()
  const [lang, toggleLang] = useLanguage()
  const [theme, toggleTheme] = useTheme()
  useSmoothScroll()

  useEffect(() => {
    document.title = `${profile.name[lang]} | ${profile.title[lang]}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', hero[lang].lead)
    // Text lengths changed: let the scroll effects measure again.
    window.dispatchEvent(new Event('resize'))
  }, [lang, hero, profile])

  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip" href="#main">{ui[lang].skip}</a>
      <Intro lang={lang} />
      <Header lang={lang} theme={theme} onLang={toggleLang} onTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero lang={lang} />
        <About lang={lang} />
        <Projects lang={lang} />
        <Experience lang={lang} />
        <Skills lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <BackToTop lang={lang} />
    </>
  )
}
