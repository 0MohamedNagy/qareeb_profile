// Per service: accent token and a 24x24 line icon.
const KEYS = ['mobile', 'web', 'dashboard', 'saas', 'system', 'idea']

export const ACCENTS = Object.fromEntries(KEYS.map((key) => [key, `var(--accent-${key})`]))

export const ICONS = {
  mobile: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM11 18h2',
  web: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18M6.5 6.5h.01M9.5 6.5h.01',
  dashboard: 'M4 4h6v8H4ZM14 4h6v4h-6ZM14 12h6v8h-6ZM4 16h6v4H4Z',
  saas: 'M12 3l9 5-9 5-9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5',
  system: 'M4 5h5v5H4ZM15 14h5v5h-5ZM9 7.5h5.5a3 3 0 0 1 3 3V14M15 16.5H9.5a3 3 0 0 1-3-3V10',
  idea: 'M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9V15h-7v-1.1A6 6 0 0 1 12 3Z',
}
