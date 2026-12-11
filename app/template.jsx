// A template (unlike a layout) remounts on every navigation, so the page-enter animation replays.
export default function Template({ children }) {
  return <div className="page">{children}</div>
}
