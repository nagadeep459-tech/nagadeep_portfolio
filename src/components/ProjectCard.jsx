import { Link } from 'react-router-dom'
import './ProjectCard.css'

export default function ProjectCard({ project }) {
  return (
    <Link className="strip-card" to="/projects">
      <span className="strip-arrow">↗</span>
      <div className="strip-num">{project.id}</div>
      <div className="strip-title">{project.shortName}</div>
      <div className="strip-tags">
        {project.tags.slice(0, 3).map((tag) => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
      </div>
    </Link>
  )
}
