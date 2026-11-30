// Picks a line icon for text that can be edited in the dashboard: first matching word wins.
const pick = (rules, fallback) => (...texts) => {
  const text = texts.filter(Boolean).join(' ').toLowerCase()
  return rules.find(([, words]) => words.test(text))?.[0] ?? fallback
}

export const skillIcon = pick([
  ['branch', /^git$/],
  ['layers', /architecture|solid|mvvm|mvc|pattern/],
  ['blocks', /\bbloc\b/],
  ['box', /cubit/],
  ['drop', /riverpod/],
  ['share', /provider/],
  ['target', /get_?it|injectable/],
  ['state', /redux|getx|mobx|state/],
  ['box', /package|modular/],
  ['swap', /\bdio\b|\bhttp|socket/],
  ['plug', /api|rest|integration/],
  ['hexagon', /\bhive\b/],
  ['database', /sql|database|storage|realm|isar|drift|cache/],
  ['bell', /notification|push|fcm/],
  ['chat', /chat|messag/],
  ['globe', /location|geofenc|gps/],
  ['test', /test|qa/],
  ['loop', /ci\s*\/?\s*cd|pipeline|devops|release|deploy/],
  ['store', /store|publish/],
  ['team', /team|leader|mentor/],
  ['bulb', /product|thinking|design|ux|ui\b/],
  ['chart', /business|analy/],
  ['rocket', /delivery|launch|agile|scrum/],
  ['phone', /mobile|app|android/],
], 'code')

export const categoryIcon = pick([
  ['shield', /field|security|guard|operation|ميدان|أمن|العمليات/],
  ['truck', /deliver|ship|logistic|توصيل|شحن/],
  ['box', /wholesale|commerce|b2b|retail|market|supplier|تجارة|جملة|متجر|سوق|مورد/],
  ['heart', /health|clinic|medical|صح|عياد/],
  ['calendar', /book|reserv|حجز|حجوزات/],
  ['leaf', /farm|agri|زراع|مزرع/],
], 'tag')

export const factIcon = pick([
  ['calendar', /year|سنة|سنوات|سنين/],
  ['building', /compan|employer|career stop|شرك|جه[ةت]|محط/],
  ['devices', /platform|ios|android|منص/],
  ['team', /team|فريق/],
  ['grid', /project|app|مشروع|مشاريع|تطبيق/],
], 'chart')

export const pointIcon = pick([
  ['team', /lead|team|قياد|فريق/],
  ['devices', /platform|منص/],
  ['layers', /grow|النمو|بنية/],
  ['chart', /business|sense|العمل|بيزنس/],
  ['code', /code|clean|كود/],
  ['rocket', /deliver|ship|launch|تسليم|إطلاق/],
], 'bulb')

export const studyIcon = pick([
  ['award', /certif|course|award|شهادة|دورة/],
  ['book', /train|program|bootcamp|تدريب|برنامج/],
], 'cap')

export const NAV_ICONS = { about: 'user', services: 'layers', work: 'grid', education: 'cap', experience: 'briefcase', skills: 'code', contact: 'mail' }
