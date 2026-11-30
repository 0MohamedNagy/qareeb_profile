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
  // Fetch the Arabic fonts early, for Arabic readers only (the list is written by the build).
  var fonts = lang !== 'en' && document.currentScript.dataset.arabicFonts
  ;(fonts ? fonts.split(' ') : []).forEach(function (href) {
    var link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'font'
    link.type = 'font/woff2'
    link.crossOrigin = 'anonymous'
    link.href = href
    document.head.appendChild(link)
  })
})()
