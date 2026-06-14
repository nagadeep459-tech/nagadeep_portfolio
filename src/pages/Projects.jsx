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

        {/* ── RESEARCH CALLOUT ── */}
        <div className="pub-callout reveal">
          <div className="pub-callout-label">🔬 RESEARCH &amp; PUBLICATIONS</div>
          <div className="pub-entry">
            <div className="pub-entry-title">ONGOING RESEARCH · 2026</div>
            <p>
              <strong>EEG-Based Music Emotion Recognition</strong> — Co-authoring
              a manuscript targeted for IEEE, presenting a multi-architecture study
              using CNN-BiLSTM, FBCL-Net, multimodal EEG-audio fusion, and MuSE-GAT
              for music-induced emotion classification on the MUSIN-G dataset.
              Manuscript in preparation for submission.
            </p>
          </div>
          <div className="pub-entry">
            <div className="pub-entry-title">IEEE PUBLICATION</div>
            <p>
              <strong>SafeRepurpose</strong> — AI-driven personalized drug
              repurposing and interaction safety analysis framework combining
              multimodal biomedical data fusion, DDI risk prediction, ADR scoring,
              and explainable model outputs.
            </p>
          </div>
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
