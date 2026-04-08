import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="card">
      <h2>Page not found</h2>
      <p className="objective">The page you are trying to open does not exist.</p>
      <Link className="back-home" to="/">
        Go back to Home
      </Link>
    </section>
  )
}

export default NotFoundPage
