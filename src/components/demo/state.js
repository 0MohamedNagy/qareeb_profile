// Example data only. Each service keeps its own state, shared by the phone and the window.
const REQUESTS = [
  { id: 3, status: 0 },
  { id: 2, status: 1 },
  { id: 1, status: 2 },
]

export const initialState = () => ({
  mobile: { step: 0, product: 0, option: 0, delivery: 0, tab: 0, requests: REQUESTS.slice(1) },
  web: { page: 0, open: -1, name: '', message: '', notice: '' },
  dashboard: { tab: 0, filter: -1, requests: REQUESTS },
  saas: { space: 0, role: 0, members: [[0, 1], [0]] }, // per workspace: the role of each member
  system: { tab: 0, orders: [0, 1, 2], supplied: false }, // the stage of each order
})

export const advance = (requests, id) =>
  requests.map((r) => (r.id === id ? { ...r, status: (r.status + 1) % 3 } : r))

export const TONES = [
  'var(--color-info)',
  'var(--color-warning)',
  'var(--color-mint)',
  'var(--accent-other)',
]

export const tone = (index) => ({ '--chip': TONES[index] })
