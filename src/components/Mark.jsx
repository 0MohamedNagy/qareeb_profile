/** Three stacked screens: the same idea as the hero object and the favicon. */
export default function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path className="mark__low" d="M16 17 29 23 16 29 3 23z" />
      <path className="mark__mid" d="M16 10 29 16 16 22 3 16z" />
      <path className="mark__top" d="M16 3 29 9 16 15 3 9z" />
    </svg>
  )
}
