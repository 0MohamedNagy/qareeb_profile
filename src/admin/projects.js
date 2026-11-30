// State and actions of the projects tab. It lives above the tabs so an open draft survives switching.
import { useState } from 'react'
import { projects as samples } from '../content/portfolio.js'
import { cms } from '../lib/cms.js'
import { cleanProject, fullProject, projectProblem, stable } from './model.js'
import { S } from './strings.js'

const P = S.projects
const failed = (result) => ({ error: true, text: `${S.save.failed} ${S.status[result.errors?.data] ?? S.status[result.status] ?? S.status.server}` })
const open = (project) => {
  const data = fullProject(project?.data)
  return { id: project?.id ?? null, data, published: project?.published ?? false, original: { data, published: project?.published ?? false } }
}

export function useProjects(initial, confirm) {
  const [list, setList] = useState(initial)
  const [draft, setDraft] = useState(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState(null)

  const dirty = Boolean(draft) && (draft.published !== draft.original.published
    || stable(cleanProject(draft.data)) !== stable(cleanProject(draft.original.data)))

  async function reload(message = null) {
    setBusy(true)
    const result = await cms.getAll()
    setBusy(false)
    if (result.status !== 'ok') return setNote(failed(result))
    setList(result.data.projects)
    setNote(message)
  }

  const start = (project) => {
    setNote(null)
    setDraft(open(project))
  }

  const back = async () => {
    if (dirty && !(await confirm(S.confirm.leaveProject))) return
    setNote(null)
    setDraft(null)
  }

  async function save() {
    const problem = projectProblem(draft)
    if (problem) return setNote({ error: true, check: true, text: problem === 'fix' ? S.save.fix : S.errors[problem] })
    const fields = { data: cleanProject(draft.data), published: draft.published }
    setBusy(true)
    const result = draft.id ? await cms.updateProject(draft.id, fields) : await cms.createProject(fields)
    setBusy(false)
    if (result.status !== 'ok') {
      // A create that got no answer may have happened: do not invite a blind second one.
      if (!draft.id && result.status === 'network') return setNote({ error: true, text: P.checkFirst })
      return setNote(failed(result))
    }
    const saved = result.data
    setList((items) => (items.some((p) => p.id === saved.id)
      ? items.map((p) => (p.id === saved.id ? saved : p))
      : [...items, saved]))
    setDraft(open(saved))
    setNote({ text: S.save.saved })
  }

  async function toggle(project) {
    const published = !project.published
    const problem = projectProblem({ data: project.data, published })
    if (problem) return setNote({ error: true, text: problem === 'fix' ? S.save.fix : S.errors[problem] })
    setBusy(true)
    const result = await cms.updateProject(project.id, { published })
    setBusy(false)
    if (result.status === 'not_found') return reload({ error: true, text: P.outdated })
    if (result.status !== 'ok') return setNote(failed(result))
    setList((items) => items.map((p) => (p.id === project.id ? result.data : p)))
    setNote({ text: P.updated })
  }

  async function remove(project) {
    if (!(await confirm({ ...S.confirm.deleteProject, danger: true }))) return
    setBusy(true)
    const result = await cms.deleteProject(project.id)
    setBusy(false)
    if (result.status !== 'ok' && result.status !== 'not_found') return setNote(failed(result))
    setList((items) => items.filter((p) => p.id !== project.id))
    setDraft(null)
    setNote({ text: P.deleted })
  }

  async function move(from, to) {
    const next = [...list]
    next.splice(to, 0, ...next.splice(from, 1))
    setList(next)
    setBusy(true)
    const result = await cms.reorderProjects(next.map((p) => p.id))
    setBusy(false)
    if (result.status === 'ok') return setNote({ text: P.reordered })
    setList(list)
    if (result.status === 'invalid') return reload({ error: true, text: P.outdated })
    setNote(failed(result))
  }

  // One at a time, so the order is kept. Drafts: nothing changes on the site until published.
  async function importSamples() {
    setBusy(true)
    setNote(null)
    for (const { id: _id, builtin: _builtin, ...data } of samples) {
      const result = await cms.createProject({ data, published: false })
      if (result.status !== 'ok') {
        await reload(failed(result))
        return
      }
    }
    await reload({ text: P.imported })
  }

  return { list, draft, setDraft, busy, note, setNote, dirty, reload, start, back, save, toggle, remove, move, importSamples }
}
