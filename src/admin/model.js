// Pure helpers: editing nested values, tidying data before saving, and field checks.
import { webUrl } from '../lib/url.js'

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const blankValue = (value) =>
  Array.isArray(value) ? value.every(blankValue)
    : isObject(value) ? Object.values(value).every(blankValue)
      : !value

/** A value plus a way to change it. Changes are functional, so late ones (uploads) do not undo others. */
export function lens(value, set) {
  return {
    value,
    set,
    at(key, filler = '') {
      return lens(value?.[key], (next) =>
        set((parent) => {
          let copy
          if (typeof key === 'number') {
            copy = [...(parent ?? [])]
            while (copy.length < key) copy.push(structuredClone(filler))
          } else {
            copy = { ...parent }
          }
          copy[key] = typeof next === 'function' ? next(copy[key]) : next
          return copy
        }),
      )
    },
  }
}

/** Same text for equal values whatever the key order (the database reorders keys). */
export function stable(value) {
  if (Array.isArray(value)) return `[${value.map(stable).join(',')}]`
  if (!isObject(value)) return JSON.stringify(value) ?? 'null'
  return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stable(value[key])}`).join(',')}}`
}

function trim(value) {
  if (typeof value === 'string') return value.trim()
  if (Array.isArray(value)) return value.map(trim)
  if (!isObject(value)) return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, trim(item)]))
}

/** Two lists edited row by row: drops the rows that are empty in both languages. */
function pair(data, name, blank) {
  const a = data.ar?.[name] ?? []
  const b = data.en?.[name] ?? []
  const rows = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i] ?? blank, b[i] ?? blank])
    .filter((row) => !row.every(blankValue))
  return {
    ...data,
    ar: { ...data.ar, [name]: rows.map((row) => row[0]) },
    en: { ...data.en, [name]: rows.map((row) => row[1]) },
  }
}

const cleaners = {
  about: (data) => pair(pair(pair(pair(data, 'title', ''), 'body', ''), 'points', { title: '', text: '' }), 'facts', { value: '', label: '' }),
  services: (data) => data
    .map((service) => ({
      ...service,
      ar: { ...service.ar, tags: (service.ar?.tags ?? []).filter(Boolean) },
      en: { ...service.en, tags: (service.en?.tags ?? []).filter(Boolean) },
    }))
    .filter((service) => !blankValue(service)),
  process: (data) => data.filter((step) => !blankValue(step)),
  stats: (data) => data.filter((stat) => !blankValue(stat)),
  experience: (data) =>
    data.map((job) => pair(job, 'points', '')).filter((job) => !blankValue({ ...job, current: false })),
  skills: (data) =>
    data
      .map((set) => ({
        ...set,
        items: (set.items ?? [])
          .map((item) => (typeof item === 'string' ? { name: item } : item))
          .filter((item) => item.name || item.icon)
          .map((item) => (item.icon ? item : item.name)),
      }))
      .filter((set) => set.items.length > 0 || !blankValue(set.group)),
}

export function clean(key, data) {
  const tidy = trim(data)
  return cleaners[key] ? cleaners[key](tidy) : tidy
}

export const sameSection = (key, a, b) => stable(clean(key, a)) === stable(clean(key, b))

export const badUrl = (value) => Boolean(value?.trim()) && !webUrl(value.trim())
export const badEmail = (value) => Boolean(value?.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

export function sectionIsValid(key, data) {
  if (key === 'profile') return !badUrl(data.github) && !badUrl(data.linkedin) && !badEmail(data.email)
  if (key === 'experience') return data.every((job) => !badUrl(job.url))
  return true
}

// ---------------------------------------------------------------- projects

const text = () => ({ title: '', category: '', role: '', summary: '', features: [] })

/** Stored project data may lack fields. */
export const fullProject = (data = {}) => ({
  ...data,
  ar: { ...text(), ...data.ar },
  en: { ...text(), ...data.en },
  stack: data.stack ?? [],
  icon: data.icon ?? '',
  cover: data.cover ?? '',
  links: data.links ?? [],
  slug: data.slug ?? '',
  concept: data.concept === true,
  accent: data.accent ?? '',
  demo: data.demo ?? '',
  screens: data.screens ?? [],
})

export function cleanProject(data) {
  const tidy = pair(trim(fullProject(data)), 'features', '')
  return {
    ...tidy,
    stack: tidy.stack.filter(Boolean),
    screens: tidy.screens.filter(Boolean),
    links: tidy.links.filter((link) => !blankValue(link)),
  }
}

export const badSlug = (value) => Boolean(value?.trim()) && !/^[a-z0-9\u0621-\u064a]+(-[a-z0-9\u0621-\u064a]+)*$/.test(value.trim())
export const badColor = (value) => Boolean(value?.trim()) && !/^#[0-9a-f]{6}$/i.test(value.trim())

export function projectProblem({ data, published }) {
  const tidy = cleanProject(data)
  if (tidy.links.some((link) => !webUrl(link.url)) || badSlug(tidy.slug) || badColor(tidy.accent)) return 'fix'
  if (published && !(tidy.ar.title && tidy.en.title)) return 'publishTitle'
  return null
}
