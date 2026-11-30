/** A simple-icons mark, in the current text colour. */
export default function BrandIcon({ brand, className = '' }) {
  return (
    <svg className={`brandmark ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={brand.path} />
    </svg>
  )
}
