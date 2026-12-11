import { PageHero, A } from '../components/ui'
export const metadata = { title: 'MM Enterprises | Page not found' }
export default function NotFound() {
  return (<>
    <PageHero eyebrow="404" title="Page not" em="found." lead="The page you are looking for does not exist." crumb="404" />
    <section className="sec"><div className="more"><A href="/" className="btn">Back to Home</A></div></section>
  </>)
}
