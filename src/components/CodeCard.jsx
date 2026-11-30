import { useContent } from '../content/context.js'

const quote = (value) => `'${value}'`
const list = (items) => `[${items.map(quote).join(', ')}]`
const name = (item) => (typeof item === 'string' ? item : item.name)

/** The profile written as a Dart object, built only from the content. Decorative: the text beside it says the same. */
export default function CodeCard() {
  const { profile, experience, skills } = useContent()
  // Found by content, so reordering the groups in the dashboard does not change the meaning.
  const groups = skills.map((set) => (set.items ?? []).map(name).filter(Boolean))
  const main = groups.find((items) => items.some((item) => /^(bloc|clean architecture)$/i.test(item))) ?? []
  const rows = [
    ['name', profile.name.en && quote(profile.name.en)],
    ['role', profile.title.en && quote(profile.title.en)],
    ['companies', experience.filter((job) => job.current).map((job) => job.company)],
    ['platforms', [...new Set(groups.flat().filter((item) => /^(ios|android)$/i.test(item)))]],
    ['stack', main.slice(0, 3)],
  ]
    .map(([key, value]) => {
      if (Array.isArray(value)) return [key, value.length ? list(value) : '']
      return [key, value]
    })
    .filter(([, value]) => value)

  if (rows.length === 0) return null
  return (
    <figure className="code" aria-hidden="true" data-tilt="" dir="ltr">
      <figcaption><i /><i /><i /><span>developer.dart</span></figcaption>
      <pre>
        <code>
          <span style={{ '--i': 0 }}><b>const</b> developer = <em>Developer</em>(</span>
          {rows.map(([key, value], index) => (
            <span className="code__row" key={key} style={{ '--i': index + 1 }}>{key}: <s>{value}</s>,</span>
          ))}
          <span style={{ '--i': rows.length + 1 }}>);<u /></span>
        </code>
      </pre>
    </figure>
  )
}
