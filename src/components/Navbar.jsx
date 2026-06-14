import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const scrollToHomeSection = (e, sectionId) => {
    e.preventDefault()

    if (pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', `#${sectionId}`)
      return
    }

    navigate(`/#${sectionId}`)
  }

  return (
    <nav className="navbar">
      <Link className="nav-logo" to="/">NG_</Link>
      <ul className="nav-links">
        <li><Link to="/" className={pathname === '/' ? 'active' : ''}>HOME</Link></li>
        <li>
          <a
            href="#about"
            onClick={(e) => scrollToHomeSection(e, 'about')}
          >
            ABOUT
          </a>
        </li>
        <li><Link to="/projects" className={pathname === '/projects' ? 'active' : ''}>PROJECTS</Link></li>
        <li>
          <a
            href="#contact"
            onClick={(e) => scrollToHomeSection(e, 'contact')}
          >
            CONTACT
          </a>
        </li>
      </ul>
    </nav>
  )
}
