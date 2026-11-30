/**
 * A heading as whole words (Arabic letters stay joined). `accent` colours that many words at the end.
 * useLines numbers them by the line they land on, so a heading arrives line by line.
 */
export default function Words({ text = '', accent = 0 }) {
  const words = text.split(/\s+/).filter(Boolean)
  const items = words.map((word, index) => (
    <span key={`${index}-${word}`}>
      <span className={index >= words.length - accent ? 'word word--accent' : 'word'}>{word}</span>{' '}
    </span>
  ))
  if (!accent) return items
  // The accented words are grouped, so a style can keep them on one line.
  const start = Math.max(words.length - accent, 0)
  return [...items.slice(0, start), <span key="tail" className="words-tail">{items.slice(start)}</span>]
}

