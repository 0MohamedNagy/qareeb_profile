// In right-to-left text "4+" is drawn as "+4": isolate such numbers in Arabic strings, whether
// they come from portfolio.js or the dashboard. Other strings (links among them) are untouched.
const ARABIC = /[؀-ۿ]/

export function isolateNumbers(value) {
  if (typeof value === 'string') {
    return ARABIC.test(value) ? value.replace(/(?<![\u2066\d.,+])\+?\d+(?:[.,]\d+)*\+/g, '\u2066$&\u2069') : value
  }
  if (Array.isArray(value)) return value.map(isolateNumbers)
  if (value === null || typeof value !== 'object') return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, isolateNumbers(item)]))
}
