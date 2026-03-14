import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../components/useReveal'
import { projects } from '../data/projects'
import './Projects.css'

export default function Projects() {
  useReveal()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="page">
      <div className="container">

        {/* ── PAGE HERO ── */}
        <div className="projects-page-hero">
          <Link className="back-link" to="/">← Back to Home</Link>
          <p className="hero-tag">✦ Selected Work</p>
          <h1 className="projects-page-title">
            Projects &amp;<br />
            <span className="gradient-text">Research</span>
          </h1>
        </div>

        {/* ── PROJECTS LIST ── */}
        <div className="projects-list">
          {projects.map((p) => (
            <div className="project-item reveal" key={p.id}>
              <div className="project-num">{p.id}</div>
              <div className="project-body">
                <h2 className="project-name">{p.name}</h2>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a
                  className="gh-link"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  ⌥ GitHub
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── PUBLICATION CALLOUT ── */}
        <div className="pub-callout reveal">
          <div className="pub-callout-label">🔬 ONGOING RESEARCH · 2025</div>
          <p>
            Developing a <strong>deep learning–based framework for lung condition
            classification</strong> (Normal, COVID-19, Pneumonia) using hybrid model
            architectures and hybrid loss functions. Aimed at publication in a
            peer-reviewed journal.
          </p>
        </div>

      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-copy">© 2025 — Nagadeep Narasimha Gupta</div>
        <Link className="footer-name" to="/">← Home</Link>
      </footer>
    </div>
  )
}
