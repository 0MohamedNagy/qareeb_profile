/**
 * Real in-page link. The browser does the scrolling and the history entry;
 * focus then moves to `focusId` when it differs from the scroll target.
 */
export default function AnchorLink({ to, focusId = to, children, ...props }) {
  const moveFocus = () => {
    setTimeout(() => document.getElementById(focusId)?.focus({ preventScroll: true }))
  }

  return (
    <a href={`#${to}`} onClick={moveFocus} {...props}>
      {children}
    </a>
  )
}
