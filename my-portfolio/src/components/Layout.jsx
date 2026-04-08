import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <h1 className="brand">Anmol Sharma</h1>
        <nav className="nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/experience">Experience</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/skills-education">Skills & Education</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main className="portfolio">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
