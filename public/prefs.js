// Saved language and theme, applied before the first paint (see src/lib/prefs.js).
;(function () {
  var root = document.documentElement
  var lang, theme
  try {
    lang = localStorage.getItem('lang')
    theme = localStorage.getItem('theme')
  } catch {}
  if (lang === 'en') {
    root.lang = 'en'
    root.dir = 'ltr'
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  root.dataset.theme = theme
})()
