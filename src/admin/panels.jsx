// One form per dashboard tab (listed in tabs.js). `section(key)` returns the lens of a portfolio.js export.
import { SECTIONS } from '../lib/sections.js'
import { lens } from './model.js'
import { Both, Checkbox, Field, ImageField, List, Texts } from './fields.jsx'
import { S } from './strings.js'

const f = S.f

function Group({ title, children }) {
  return (
    <section className="block">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}

export function Profile({ section }) {
  const profile = section('profile')
  return (
    <>
      <Group>
        <Both label={f.name} ar={profile.at('name').at('ar')} en={profile.at('name').at('en')} />
        <Both label={f.jobTitle} ar={profile.at('title').at('ar')} en={profile.at('title').at('en')} />
        <ImageField label={f.photo} fields={profile.at('photo')} />
      </Group>
      <Group>
        <p className="field__hint">{f.optional}</p>
        <Field label={f.email} field={profile.at('email')} type="email" />
        <Field label={f.linkedin} field={profile.at('linkedin')} type="url" />
      </Group>
    </>
  )
}

export function Hero({ section }) {
  const stats = section('stats')
  return (
    <>
      <Group>
        <Texts root={section('hero')} items={[['eyebrow', f.eyebrow], ['headline', f.headline, true], ['lead', f.lead, true], ['primary', f.primary], ['secondary', f.secondary]]} />
      </Group>
      <Group>
        <List title={f.stats} noun={f.stat} lists={[stats]} blank={{ value: '', ar: '', en: '' }} level={2}>
          {([stat]) => (
            <>
              <Field label={f.value} field={stat.at('value')} dir="ltr" />
              <Both label={f.caption} ar={stat.at('ar')} en={stat.at('en')} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/** A point's two languages share one icon. */
export function About({ section }) {
  const about = section('about')
  const ar = about.at('ar')
  const en = about.at('en')
  const lines = (name, title, noun, multiline) => (
    <Group>
      <List title={title} noun={noun} lists={[ar.at(name), en.at(name)]} blank="" level={2}>
        {([a, b]) => <Both label={noun} ar={a} en={b} multiline={multiline} />}
      </List>
    </Group>
  )
  return (
    <>
      <Group><Texts root={about} items={[['label', f.label]]} /></Group>
      {lines('title', f.titleLines, f.line)}
      {lines('body', f.body, f.paragraph, true)}
      <Group>
        <List title={f.facts} noun={f.fact} lists={[ar.at('facts'), en.at('facts')]} blank={{ value: '', label: '' }} level={2}>
          {([a, b]) => (
            <>
              <Both label={f.value} ar={a.at('value')} en={b.at('value')} />
              <Both label={f.caption} ar={a.at('label')} en={b.at('label')} />
            </>
          )}
        </List>
      </Group>
      <Group>
        <List title={f.points} noun={f.point} lists={[ar.at('points'), en.at('points')]} blank={{ title: '', text: '' }} level={2}>
          {([a, b]) => (
            <>
              <Both label={f.pointTitle} ar={a.at('title')} en={b.at('title')} />
              <Both label={f.pointText} ar={a.at('text')} en={b.at('text')} multiline />
              <ImageField label={f.icon} fields={[a.at('icon'), b.at('icon')]} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

const newStudy = {
  example: false,
  ar: { degree: '', school: '', years: '', note: '' },
  en: { degree: '', school: '', years: '', note: '' },
}

export function Education({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('educationText')} items={[['label', f.label], ['title', f.title], ['lead', f.sectionLead, true], ['example', f.exampleBadge]]} />
      </Group>
      <Group>
        <p className="field__hint">{f.studiesHint}</p>
        <List title={f.studies} noun={f.study} lists={[section('education')]} blank={newStudy} level={2}>
          {([study]) => (
            <>
              <Checkbox label={f.isExample} field={study.at('example')} hint={f.isExampleHint} />
              <Texts root={study} items={[['degree', f.degree], ['school', f.school], ['years', f.years], ['note', f.studyNote, true]]} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

const newJob = {
  company: '', current: false, url: '', logo: '',
  ar: { type: '', role: '', about: '', points: [] },
  en: { type: '', role: '', about: '', points: [] },
}

export function Experience({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('experienceText')} items={[['label', f.label], ['title', f.title], ['now', f.now], ['companies', f.companies]]} />
      </Group>
      <Group>
        <List title={f.jobs} noun={f.job} lists={[section('experience')]} blank={newJob} level={2}>
          {([job]) => {
            const ar = job.at('ar')
            const en = job.at('en')
            return (
              <>
                <Field label={f.company} field={job.at('company')} />
                <Checkbox label={f.current} field={job.at('current')} />
                <Field label={f.url} field={job.at('url')} type="url" />
                <ImageField label={f.logo} fields={job.at('logo')} hint={`${f.logoHint} ${S.upload.hint}`} />
                <Texts root={job} items={[['type', f.jobType], ['role', f.role], ['about', f.aboutCompany, true]]} />
                <List title={f.duties} noun={f.point} lists={[ar.at('points'), en.at('points')]} blank="">
                  {([a, b]) => <Both label={f.point} ar={a} en={b} />}
                </List>
              </>
            )
          }}
        </List>
      </Group>
    </>
  )
}

/** A skill is stored as a name, or { name, icon }; the form always edits the second shape. */
function asObject(item) {
  const object = (value) => (typeof value === 'string' ? { name: value, icon: '' } : { name: '', icon: '', ...value })
  return lens(object(item.value), (next) =>
    item.set((old) => (typeof next === 'function' ? next(object(old)) : next)),
  )
}

export function Skills({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('skillsText')} items={[['label', f.label], ['title', f.title], ['lead', f.lead]]} />
      </Group>
      <Group>
        <List title={f.groups} noun={f.group} lists={[section('skills')]} blank={{ group: { ar: '', en: '' }, items: [] }} level={2}>
          {([set]) => (
            <>
              <Both label={f.groupName} ar={set.at('group').at('ar')} en={set.at('group').at('en')} />
              <List title={f.skills} noun={f.skill} lists={[set.at('items')]} blank="">
                {([item]) => {
                  const skill = asObject(item)
                  return (
                    <>
                      <Field label={f.skillName} field={skill.at('name')} />
                      <ImageField label={f.icon} fields={skill.at('icon')} />
                    </>
                  )
                }}
              </List>
            </>
          )}
        </List>
      </Group>
    </>
  )
}

const PROJECT_TEXTS = ['label', 'title', 'conceptNote', 'concept', 'empty', 'viewAll', 'allTitle', 'count', 'filter', 'all', 'back', 'role', 'category', 'features', 'stack', 'suggested', 'links', 'tryIt', 'tryHint', 'screens', 'screen', 'previous', 'next', 'related', 'progress']

export function ProjectTexts({ section }) {
  const texts = section('projectsText')
  return (
    <>
      <Group>
        <Checkbox label={f.showSamples} field={texts.at('showSamples')} hint={f.showSamplesHint} />
      </Group>
      <details className="block">
        <summary>{f.sectionTexts}</summary>
        <Texts root={texts} items={PROJECT_TEXTS.map((name) => [name, f.projectText[name], name === 'conceptNote' || name === 'tryHint'])} />
      </details>
    </>
  )
}

// Paths inside contact.ar / contact.en. A third value marks a long text.
const CONTACT_GROUPS = [
  ['contactHead', [['label', 'label'], ['title', 'title'], ['accent', 'accent'], ['availability', 'availability'], ['note', 'note', true], ['email', 'emailLabel'], ['linkedin', 'linkedinLabel']]],
  ['contactNext', [['next.title', 'title'], ['next.one', 'step1', true], ['next.two', 'step2', true], ['next.three', 'step3', true]]],
  ['contactForm', ['title', 'name', 'email', 'topic', 'message', 'messageHint', 'tooLong', 'send', 'sending'].map((k) => [`form.${k}`, k])
    .concat(['app', 'job', 'other'].map((k) => [`form.topics.${k}`, k]))],
  ['contactErrors', ['nameRequired', 'nameShort', 'nameLong', 'emailRequired', 'emailInvalid', 'topicRequired', 'messageRequired', 'messageShort', 'messageLong'].map((k) => [`form.errors.${k}`, k])
    .concat(['network', 'rate_limited', 'not_set_up', 'server'].map((k) => [`form.fail.${k}`, k, true]))],
  ['contactSuccess', ['title', 'text', 'ticket', 'again'].map((k) => [`form.success.${k}`, k])],
]

export function Contact({ section }) {
  const contact = section('contact')
  const at = (lang, path) => path.split('.').reduce((field, key) => field.at(key), contact.at(lang))
  return CONTACT_GROUPS.map(([group, items], index) => {
    const fields = items.map(([path, label, multiline]) => (
      <Both key={path} label={f.contactText[label] ?? f[label]} multiline={multiline} ar={at('ar', path)} en={at('en', path)} />
    ))
    if (index === 0) return <Group key={group}>{fields}</Group>
    return (
      <details className="block" key={group}>
        <summary>{f[group]}</summary>
        <p className="field__hint">{f.contactHint}</p>
        {fields}
      </details>
    )
  })
}

export function Interface({ section }) {
  const ui = section('ui')
  return (
    <>
      <Group title={f.nav}>
        {SECTIONS.map((name) => (
          <Both key={name} label={S.tabs[name === 'work' ? 'projects' : name]} ar={ui.at('ar').at('nav').at(name)} en={ui.at('en').at('nav').at(name)} />
        ))}
      </Group>
      <Group title={f.buttons}>
        <Texts root={ui} items={['langSwitch', 'theme', 'menu', 'top', 'scroll', 'skip', 'pause', 'play', 'home', 'notFound', 'loading'].map((name) => [name, f[name]])} />
      </Group>
    </>
  )
}
