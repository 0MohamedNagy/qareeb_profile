/**
 * For giant headings: the length of the longest word, so CSS can keep it inside its column
 * whatever is typed in the dashboard (see `.giant` and friends: `min(size, 100cqi / --chars)`).
 */
export const fit = (...texts) => ({
  '--chars': Math.max(4, ...texts.join(' ').split(/\s+/).map((word) => [...word].length)),
})
