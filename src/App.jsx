import { useEffect, useState } from 'react'
import AnchorLink from './components/AnchorLink'
import Backdrop from './components/Backdrop'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import { HEADER } from './content/site'

export default function App() {
  const [service, setService] = useState('mobile')

  // The page is rendered by script, so a link that opens at #services needs a scroll after mount.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    const scroll = () => target?.scrollIntoView({ behavior: 'instant' })
    scroll()
    // The web font moves things when it arrives, so land on the target again.
    if (target) document.fonts?.ready.then(scroll)
  }, [])

  return (
    <>
      <div id="top" tabIndex={-1} />
      <AnchorLink to="main" className="skip-link">
        {HEADER.skip}
      </AnchorLink>
      <Backdrop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero service={service} onService={setService} />
        <Services onTry={setService} />
      </main>
      <Footer />
    </>
  )
}
