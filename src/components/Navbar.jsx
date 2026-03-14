import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="navbar">
      <Link className="nav-logo" to="/">NG_</Link>
      <ul className="nav-links">
        <li><Link to="/" className={pathname === '/' ? 'active' : ''}>HOME</Link></li>
        <li>
          <a
            href="#about"
            onClick={(e) => {
              if (pathname !== '/') return
              e.preventDefault()
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            ABOUT
          </a>
        </li>
        <li><Link to="/projects" className={pathname === '/projects' ? 'active' : ''}>PROJECTS</Link></li>
        <li>
          <a
            href="#contact"
            onClick={(e) => {
              if (pathname !== '/') return
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            CONTACT
          </a>
        </li>
      </ul>
    </nav>
  )
}
