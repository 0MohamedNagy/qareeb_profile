/**
 * A heading as whole words (Arabic letters stay joined). `accent` colours that many words at the end.
 * useLines numbers them by the line they land on, so a heading arrives line by line.
 */
export default function Words({ text = '', accent = 0 }) {
  const words = text.split(/\s+/).filter(Boolean)
  return words.map((word, index) => (
    <span key={`${index}-${word}`}>
      <span className={index >= words.length - accent ? 'word word--accent' : 'word'}>{word}</span>{' '}
    </span>
  ))
}

