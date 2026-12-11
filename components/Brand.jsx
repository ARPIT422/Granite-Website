// Logo lockup: only the "MM" monogram is an image, everything else is live text.
export default function Brand({ className = '' }) {
  return (
    <span className={'brand ' + className} role="img" aria-label="MM Enterprises – Lakha Red Granite – From our quarries to the world">
      <img className="mm" src="/mm-mark.png" alt="" aria-hidden="true" />
      <span className="bar" aria-hidden="true" />
      <span className="bt" aria-hidden="true">
        <b className="b1">MM ENTERPRISES</b>
        <b className="b2">LAKHA RED GRANITE</b>
        <span className="b3"><i />FROM OUR QUARRIES TO THE WORLD<i /></span>
      </span>
    </span>
  )
}
