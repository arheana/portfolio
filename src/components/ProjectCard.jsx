import { Link } from "react-router-dom"
import ProjectImage from "./ProjectImage"

function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="project-card"
    >

      <span className="card-tab">
        <span className="tab-label">
          <span className="tab-flag" aria-hidden="true" />
          {project.category}
        </span>
      </span>

      <div className="project-image">
        <ProjectImage src={project.image} alt={project.title} />
        <span className="project-tag">{project.tag}</span>
      </div>

      <div className="project-info">
        <p className="project-company">{project.company}</p>
        <h3>{project.title}</h3>
        <p className="project-type">{project.type}</p>
        <span className="project-link">View project →</span>
      </div>

    </Link>
  )
}

export default ProjectCard
