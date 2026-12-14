import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../components/useReveal'
import Marquee from '../components/Marquee'
import ProjectCard from '../components/ProjectCard'
import { projects, experience, skills, certs, education } from '../data/projects'
import './Home.css'

export default function Home() {
  useReveal()

  useEffect(() => {
    const sectionId = window.location.hash.slice(1)

    if (sectionId) {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      })
      return
    }

    window.scrollTo(0, 0)
  }, [])

  const scrollToContact = (e) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    window.history.replaceState(null, '', '#contact')
  }

  return (
    <div className="page">

      {/* ── HERO ── */}
      <div className="hero container">
        <div className="grid-bg" />
        <div className="orb orb1" />
        <div className="orb orb2" />

        <p className="hero-tag">✦ AI & Data Science Engineer</p>
        <h1 className="hero-title">
          Reddy Nagadeep
          <span className="hero-title-line2 gradient-text"> Narasimha Gupta</span>
        </h1>
        <p className="hero-sub">
          Building intelligent systems — from scalable big data pipelines to
          production-ready deep learning models for medical imaging, sentiment
          analysis, and beyond.
        </p>
        <div className="hero-ctas">
          <Link className="btn-primary" to="/projects">↗ View Projects</Link>
          <a className="btn-ghost" href="#contact" onClick={scrollToContact}>Get in Touch</a>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line" />
          <span className="scroll-text">SCROLL</span>
        </div>
      </div>

      {/* ── MARQUEE ── */}
      <Marquee />

      {/* ── FEATURED PROJECTS STRIP ── */}
      <section className="projects-strip">
        <div className="container">
          <p className="strip-label">✦ Featured Projects</p>
          <div className="strip-grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div className="view-all-row">
            <Link className="btn-ghost" to="/projects">View All Projects ↗</Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about">
        <div className="container">
          <p className="section-eyebrow reveal">✦ About Me</p>
          <h2 className="section-title reveal">
            Engineer. Researcher.<br />Problem Solver.
          </h2>
          <div className="about-grid">
            <div className="about-text reveal">
              <p>I'm <strong>Nagadeep</strong>, an AI & Data Science undergraduate at Amrita
              Vishwa Vidyapeetham with a CGPA of <strong>8.16</strong>. I specialise in
              end-to-end ML pipelines — from raw data ingestion to model training,
              optimization, and deployment.</p>
              <p>My focus areas are <strong>deep learning, computer vision, and graph neural
              networks</strong> — spanning EEG emotion recognition, multi-agent thermal
              search &amp; rescue, biomedical AI, and full-stack data-driven applications.</p>
              <p>Beyond the code, I lead outreach workshops that bring <strong>AI literacy</strong>
              to high school students, simplifying complex concepts into practical sessions.</p>
              <p>Languages I speak: <strong>English, Hindi, Telugu</strong>. Sports I play:
              badminton and cricket. 🏏</p>
            </div>
            <div className="reveal">
              <h3 className="edu-heading">EDUCATION</h3>
              {education.map((e) => (
                <div className="edu-card" key={e.inst}>
                  <div className="edu-inst">{e.inst}</div>
                  <div className="edu-degree">{e.degree}</div>
                  <div className="edu-score">{e.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="exp-section">
        <div className="container">
          <p className="section-eyebrow reveal">✦ Research Experience &amp; Publication</p>
          <h2 className="section-title reveal">Where I've Contributed</h2>
          {experience.map((exp) => (
            <div className="exp-card reveal" key={exp.org}>
              <div className="exp-header">
                <div>
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-org">{exp.org}</div>
                </div>
                <div className="exp-period">{exp.period}</div>
              </div>
              <div className="exp-paper">
                <span className="exp-paper-badge">ICogSys 2026 · Published Paper</span>
                <p>{exp.paperTitle}</p>
              </div>
              <ul className="exp-list">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="skills-section">
        <div className="container">
          <p className="section-eyebrow reveal">✦ Technical Skills</p>
          <h2 className="section-title reveal">What I Work With</h2>
          <div className="skills-grid">
            {skills.map((s) => (
              <div className="reveal" key={s.group}>
                <div className="skill-group-title">{s.group}</div>
                <ul className="skill-list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section>
        <div className="container">
          <p className="section-eyebrow reveal">✦ Certifications</p>
          <h2 className="section-title reveal">Credentials</h2>
          <div className="cert-grid">
            {certs.map((c) => (
              <div className="cert-card reveal" key={c.name}>
                <div className="cert-issuer">{c.issuer}</div>
                <div className="cert-name">{c.name}</div>
              </div>
            ))}
          </div>

          <div className="community-block reveal">
            <p className="section-eyebrow" style={{ marginBottom: '1rem' }}>
              ✦ Community Outreach · SSR Project (2025)
            </p>
            <p>
              Led a Student Social Responsibility initiative at{' '}
              <strong>St. Mary&apos;s Residential School, Kollam</strong> delivering{' '}
              <strong>hands-on academic guidance and financial literacy</strong> to Classes 9–12.
              Simplified AI concepts through practical workshops on using AI tools for research,
              writing, and project management, while sharing real-life examples on earning,
              money management, and smart spending.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="contact-section">
        <div className="container">
          <p className="section-eyebrow reveal">✦ Contact</p>
          <h2 className="section-title reveal">Let's Connect</h2>
          <div className="contact-grid">
            <div className="reveal">
              <p className="contact-note">
                <strong>Open to opportunities & collaborations.</strong>
                Whether it's a research project, internship, or just a good conversation
                about AI — reach out anytime.
              </p>
              <div className="social-links">
                <a
                  className="social-btn"
                  href="https://github.com/nagadeep459-tech"
                  target="_blank"
                  rel="noreferrer"
                >
                  ⌥ GitHub
                </a>
                <a
                  className="social-btn"
                  href="https://www.linkedin.com/in/nagadeep-r-92778928a"
                  target="_blank"
                  rel="noreferrer"
                >
                  ⌘ LinkedIn
                </a>
              </div>
            </div>
            <div className="contact-info reveal">
              <a href="mailto:nagadeep459@gmail.com">
                <div className="contact-icon">✉</div>
                nagadeep459@gmail.com
              </a>
              <a href="tel:+919849468410">
                <div className="contact-icon">☎</div>
                +91 98494 68410
              </a>
              <a href="https://github.com/nagadeep459-tech" target="_blank" rel="noreferrer">
                <div className="contact-icon">⌥</div>
                github.com/nagadeep459-tech
              </a>
              <a
                href="https://www.linkedin.com/in/nagadeep-r-92778928a"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-icon">⌘</div>
                linkedin.com/in/nagadeep-r
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-copy">© 2026 — Built with passion</div>
        <div className="footer-name">Nagadeep_</div>
      </footer>

    </div>
  )
}
