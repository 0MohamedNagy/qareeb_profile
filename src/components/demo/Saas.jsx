import { DEMO } from '../../content/site'
import { Tabs } from './parts'
import { tone } from './state'

const t = DEMO.saas
const MAX = 4

function Spaces({ state, update }) {
  return (
    <Tabs
      label={t.pick}
      items={t.workspaces.map((text, i) => [i, text])}
      value={state.space}
      onChange={(space) => update({ space })}
    />
  )
}

export function SaasWindow({ state, update }) {
  const { space, members } = state
  const roles = members[space]
  const set = (next) => update({ members: members.map((m, i) => (i === space ? next : m)) })
  return (
    <>
      <Spaces state={state} update={update} />
      <p className="screen__title">{t.members}</p>
      <ul className="list" key={space}>
        {roles.map((role, i) => (
          <li key={i}>
            <button
              type="button"
              className="row"
              onClick={() => set(roles.map((r, n) => (n === i ? (r + 1) % t.roles.length : r)))}
            >
              <span>
                {t.member} {i + 1}
              </span>
              <span key={role} className="chip" style={tone(role)}>
                <span className="visually-hidden">{t.role}: </span>
                {t.roles[role]}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {roles.length < MAX && (
        <button type="button" className="action push" onClick={() => set([...roles, 2])}>
          {t.add}
        </button>
      )}
    </>
  )
}

// A manager may do all three, an editor the first two, a viewer the first.
export function SaasPhone({ state, update }) {
  const { role } = state
  return (
    <>
      <p className="screen__title">{t.permissions}</p>
      <Tabs label={t.role} items={t.roles.map((text, i) => [i, text])} value={role} onChange={(next) => update({ role: next })} />
      <ul className="list" key={role}>
        {t.rights.map((right, i) => {
          const allowed = i < t.rights.length - role
          return (
            <li key={right} className="row row--stack">
              <span>{right}</span>
              <span className="chip" style={tone(allowed ? 2 : 3)}>
                {t.allowed[allowed ? 0 : 1]}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="push" role="status">
        {t.workspaces[state.space]} · {t.members}: {state.members[state.space].length}
      </p>
    </>
  )
}
