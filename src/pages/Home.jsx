import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Experience from '../components/Experience.jsx'
import Hero from '../components/Hero.jsx'
import Process from '../components/Process.jsx'
import Services from '../components/Services.jsx'
import Skills from '../components/Skills.jsx'
import Work from '../components/Work.jsx'

export default function Home({ lang }) {
  return (
    <>
      <Hero lang={lang} />
      <About lang={lang} />
      <Services lang={lang} />
      <Work lang={lang} />
      <Process lang={lang} />
      <Experience lang={lang} />
      <Skills lang={lang} />
      <Contact lang={lang} />
    </>
  )
}
