import { useEffect } from 'react'
import AnchorLink from './components/AnchorLink'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Providers from './components/Providers'
import Register from './components/Register'
import Sectors from './components/Sectors'

export default function App() {
  // The page is rendered by script, so a link that opens at #register needs a scroll after mount.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <div id="top" tabIndex={-1} />
      <AnchorLink to="main" className="skip-link">
        روح للمحتوى
      </AnchorLink>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Sectors />
        <Providers />
        <Register />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
