import Backdrop from '../components/Backdrop.jsx'
import Icon from '../components/Icon.jsx'
import { useContent } from '../content/context.js'

export default function NotFound({ lang, loading }) {
  const { projectsText, ui } = useContent()
  const t = ui[lang]
  return (
    <section className="page missing tone-a backdrop-host">
      <Backdrop variant="network" />
      <div className="wrap">
        {loading ? (
          <p role="status">{t.loading}</p>
        ) : (
          <>
            <h1>{t.notFound}</h1>
            <div className="actions">
              <a className="button button--solid" href="/">{t.home}<Icon name="arrow" /></a>
              <a className="button" href="/projects"><Icon name="grid" />{projectsText[lang].viewAll}</a>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
