// Language and theme. index.html applies the stored values before the first paint, so keep the
// storage keys there in step with these.
import { useEffect, useState } from 'react'
import { useMediaQuery } from './useMediaQuery.js'

function read(key, allowed) {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value) ? value : null
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
}

export function useLanguage() {
  const [lang, setLang] = useState(() => read('lang', ['ar', 'en']) ?? 'ar')

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const toggle = () => {
    const next = lang === 'ar' ? 'en' : 'ar'
    write('lang', next)
    setLang(next)
  }

  return [lang, toggle]
}

/** Follows the system until the visitor picks a theme. */
export function useTheme() {
  const [choice, setChoice] = useState(() => read('theme', ['light', 'dark']))
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)')
  const theme = choice ?? (systemDark ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b1128' : '#f6f1e6')
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    write('theme', next)
    setChoice(next)
  }

  return [theme, toggle]
}
