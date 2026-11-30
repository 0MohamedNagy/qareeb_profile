import { useContext } from 'react'
import Icon from '../components/Icon.jsx'
import { imageUrl } from '../lib/url.js'
import { AdminContext } from './context.js'
import { Both, Checkbox, Field, ImageField, List, Select, Texts } from './fields.jsx'
import { badColor, badSlug, badUrl, lens } from './model.js'
import { DEMOS } from '../prototypes/ids.js'
import SaveBar from './SaveBar.jsx'
import { S } from './strings.js'

const P = S.projects
const titleOf = (project) => project.data?.ar?.title || project.data?.en?.title || P.untitled

export function ProjectList({ projects }) {
  const { list, busy, note } = projects
  return (
    <section className="block">
      <div className="block__head">
        <h2>{P.list}</h2>
        <button type="button" className="button button--small" disabled={busy} onClick={() => projects.reload()}>{P.reload}</button>
        <button type="button" className="button button--small button--solid" disabled={busy} onClick={() => projects.start()}>{P.add}</button>
      </div>
      {note && <p className={note.error ? 'notice notice--error' : 'notice'} role={note.error ? 'alert' : 'status'}>{note.text}</p>}
      {list.length === 0 && (
        <>
          <p className="field__hint">{P.none}</p>
          <p className="field__hint">{P.importHint}</p>
          <button type="button" className="button button--small" disabled={busy} onClick={projects.importSamples}>{P.importSamples}</button>
        </>
      )}
      <ol className="items">
        {list.map((project, index) => {
          const name = titleOf(project)
          const cover = imageUrl(project.data?.cover)
          return (
            <li className="item" key={project.id}>
              <span className="item__thumb">{cover && <img src={cover} alt="" />}</span>
              <div className="item__text">
                <h3><bdi>{name}</bdi></h3>
                <span className="badge" data-on={project.published}>{project.published ? P.published : P.draft}</span>
              </div>
              <div className="item__actions">
                <button type="button" className="tool" disabled={busy || index === 0} aria-label={`${S.list.up}: ${name}`} onClick={() => projects.move(index, index - 1)}><Icon name="up" /></button>
                <button type="button" className="tool" disabled={busy || index === list.length - 1} aria-label={`${S.list.down}: ${name}`} onClick={() => projects.move(index, index + 1)}><Icon name="down" /></button>
                <button type="button" className="button button--small" disabled={busy} onClick={() => projects.toggle(project)}>{project.published ? P.unpublish : P.publish}</button>
                <button type="button" className="button button--small" disabled={busy} onClick={() => projects.start(project)}>{P.edit}</button>
                <button type="button" className="button button--small button--danger" disabled={busy} onClick={() => projects.remove(project)}>{P.delete}</button>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function ProjectEditor({ projects }) {
  const { uploading } = useContext(AdminContext)
  const { draft, setDraft, setNote, busy, dirty, note } = projects

  // Updates apply to whatever the draft is when they arrive.
  const root = lens(draft, (next) => {
    // A "fix this" message is out of date once something changes.
    setNote((old) => (old?.check ? null : old))
    setDraft((current) => current && (typeof next === 'function' ? next(current) : next))
  })
  const data = root.at('data')
  const ar = data.at('ar')
  const en = data.at('en')

  return (
    <>
      <div className="block__head">
        <button type="button" className="button button--small" disabled={busy || uploading > 0} onClick={projects.back}>{P.back}</button>
        <h2>{draft.id ? P.editTitle : P.newTitle}</h2>
      </div>
      <fieldset disabled={busy}>
        <section className="block">
          <Checkbox label={P.show} field={root.at('published')} hint={P.showHint} />
          <Checkbox label={P.concept} field={data.at('concept')} hint={P.conceptHint} />
          <Texts root={data} items={[['title', P.title], ['category', P.category], ['role', P.role], ['summary', P.summary, true]]} />
          <Field label={P.slug} field={data.at('slug')} dir="ltr" hint={P.slugHint} error={badSlug(data.at('slug').value) ? P.slugError : null} />
          <Field label={P.accent} field={data.at('accent')} dir="ltr" hint={P.accentHint} error={badColor(data.at('accent').value) ? P.accentError : null} />
        </section>
        <section className="block">
          <List title={P.screens} noun={P.screen} lists={[data.at('screens')]} blank="">
            {([shot]) => <ImageField label={P.screen} fields={shot} />}
          </List>
          <p className="field__hint">{P.screensHint}</p>
          <Select label={P.demo} field={data.at('demo')} hint={P.demoHint} options={[['', P.demoNone], ...DEMOS.map((id) => [id, P.demos[id]])]} />
        </section>
        <section className="block">
          <ImageField label={P.cover} fields={data.at('cover')} hint={`${P.coverHint} ${S.upload.hint}`} wide />
          <ImageField label={P.icon} fields={data.at('icon')} />
        </section>
        <section className="block">
          <List title={P.features} noun={P.feature} lists={[ar.at('features'), en.at('features')]} blank="">
            {([a, b]) => <Both label={P.feature} ar={a} en={b} />}
          </List>
        </section>
        <section className="block">
          <List title={P.stack} noun={P.tech} lists={[data.at('stack')]} blank="">
            {([tech]) => <Field label={P.tech} field={tech} dir="ltr" />}
          </List>
        </section>
        <section className="block">
          <List title={P.links} noun={P.link} lists={[data.at('links')]} blank={{ label: '', url: '' }}>
            {([link]) => {
              const { label, url } = link.value ?? {}
              return (
                <>
                  <Field label={P.linkLabel} field={link.at('label')} />
                  <Field label={P.linkUrl} field={link.at('url')} type="url" error={label && !url ? S.errors.linkUrl : badUrl(url) ? S.errors.url : null} />
                </>
              )
            }}
          </List>
        </section>
        {draft.id && (
          <button type="button" className="button button--small button--danger" disabled={uploading > 0} onClick={() => projects.remove(draft)}>
            {P.delete}
          </button>
        )}
      </fieldset>
      <SaveBar dirty={dirty} canSave={dirty || !draft.id} saving={busy} note={note} saveLabel={P.save} onSave={projects.save} />
    </>
  )
}
