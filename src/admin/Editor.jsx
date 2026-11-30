import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { cms } from '../lib/cms.js'
import Confirm from './Confirm.jsx'
import { AdminContext } from './context.js'
import { clean, lens, sameSection, sectionIsValid } from './model.js'
import { PANELS } from './tabs.js'
import { ProjectEditor, ProjectList } from './Projects.jsx'
import { useProjects } from './projects.js'
import SaveBar from './SaveBar.jsx'
import { S } from './strings.js'
import TopBar from './TopBar.jsx'

export default function Editor({ initial, theme, onTheme, onSignOut }) {
  const [tab, setTab] = useState(PANELS[0].id)
  const [saved, setSaved] = useState(initial.content)
  const [drafts, setDrafts] = useState(initial.content)
  const [saving, setSaving] = useState('')
  const [notes, setNotes] = useState({})
  const [uploading, setUploading] = useState(0)
  const [question, setQuestion] = useState(null)
  const heading = useRef(null)

  const confirm = useCallback((copy) => new Promise((resolve) => setQuestion({ ...copy, resolve })), [])

  const upload = useCallback(async (file) => {
    setUploading((n) => n + 1)
    try {
      return await cms.uploadMedia(file)
    } finally {
      setUploading((n) => n - 1)
    }
  }, [])

  const tools = useMemo(() => ({ uploading, upload, confirm }), [uploading, upload, confirm])
  const projects = useProjects(initial.projects, confirm)

  const changed = (key) => !sameSection(key, drafts[key], saved[key])
  const dirtyTab = (panel) => panel.keys.some(changed) || (panel.id === 'projects' && projects.dirty)
  const unsaved = PANELS.some(dirtyTab) || uploading > 0

  useEffect(() => {
    if (!unsaved) return undefined
    const warn = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [unsaved])

  const panel = PANELS.find((item) => item.id === tab)
  const { Form, Page } = panel
  const dirty = panel.keys.some(changed)

  const section = (key) =>
    lens(drafts[key], (next) => {
      setNotes((all) => ({ ...all, [panel.id]: null }))
      setDrafts((all) => ({ ...all, [key]: typeof next === 'function' ? next(all[key]) : next }))
    })

  async function save() {
    const id = panel.id
    const keys = panel.keys.filter(changed)
    const note = (value) => setNotes((all) => ({ ...all, [id]: value }))
    if (!keys.every((key) => sectionIsValid(key, drafts[key]))) return note({ error: true, text: S.save.fix })
    setSaving(id)
    note(null)
    for (const key of keys) {
      const data = clean(key, drafts[key])
      const result = await cms.saveSection(key, data)
      if (result.status !== 'ok') {
        setSaving('')
        const reason = S.status[result.errors?.data] ?? S.status[result.status] ?? S.status.server
        return note({ error: true, text: `${S.save.failed} ${reason}` })
      }
      setSaved((all) => ({ ...all, [key]: data }))
      setDrafts((all) => ({ ...all, [key]: data }))
    }
    setSaving('')
    note({ text: S.save.saved })
  }

  async function discard() {
    if (!(await confirm(S.confirm.discard))) return
    setDrafts((all) => ({ ...all, ...Object.fromEntries(panel.keys.map((key) => [key, saved[key]])) }))
    setNotes((all) => ({ ...all, [panel.id]: null }))
  }

  async function signOut() {
    if (unsaved && !(await confirm(S.confirm.signOut))) return
    onSignOut()
  }

  const go = (id) => {
    setTab(id)
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }

  const editing = panel.id === 'projects' && projects.draft

  return (
    <AdminContext value={tools}>
      <TopBar theme={theme} onTheme={onTheme} onSignOut={signOut} />
      <div className="shell">
        <nav className="tabs-nav" aria-label={S.sections}>
          <ul>
            {PANELS.map((item) => (
              <li key={item.id}>
                <button type="button" aria-current={item.id === tab ? 'page' : undefined} onClick={() => go(item.id)}>
                  {S.tabs[item.id]}
                  {dirtyTab(item) && <span className="dot-dirty"><span className="sr-only">{S.save.unsavedTab}</span></span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <main className="panel">
          <h1 ref={heading} tabIndex={-1}>{S.tabs[panel.id]}</h1>
          {editing && <ProjectEditor projects={projects} />}
          {panel.id === 'projects' && !editing && <ProjectList projects={projects} />}
          {Page && <Page />}
          {!editing && Form && (
            <>
              <fieldset disabled={saving === panel.id}>
                <Form key={panel.id} section={section} />
              </fieldset>
              <SaveBar dirty={dirty} canSave={dirty && !saving} saving={saving === panel.id} note={notes[panel.id]} onSave={save} onDiscard={discard} />
            </>
          )}
        </main>
      </div>
      {question && (
        <Confirm
          {...question}
          onAnswer={(value) => {
            question.resolve(value)
            setQuestion(null)
          }}
        />
      )}
    </AdminContext>
  )
}
