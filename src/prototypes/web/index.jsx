// The web side of a demo system, loaded as its own chunk.
import Dashboard from './Dashboard.jsx'
import StoreSite from './StoreSite.jsx'

const views = { site: StoreSite, dashboard: Dashboard }

export default function Web({ view, lang, accent, name }) {
  const View = views[view]
  return <View key={view} lang={lang} accent={accent} name={name} />
}
