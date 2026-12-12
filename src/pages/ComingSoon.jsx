import { useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import CaseTopbar from "../components/CaseTopbar"
import PaperCut from "../components/PaperCut"
import ProjectImage from "../components/ProjectImage"
import { otherProjects } from "../data/projects"
import "../index.css"
import "../shared.css"
import "../case.css"

// Placeholder for projects whose case study hasn't been written up yet.
function ComingSoon() {
  const { id } = useParams()
  const project = otherProjects.find((p) => p.id === id) ?? {
    title: "This Project",
    category: "Project",
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  return (
    <div className="cs">
      <CaseTopbar name={project.title} />

      <main>
        <section className="cs-hero cs-soon">
          <Link to="/#other-projects" className="cs-back">
            <span aria-hidden="true">←</span> BACK TO PROJECTS
          </Link>

          <div className="cs-hero-grid">
            <div className="cs-hero-text">
              <p className="cs-eyebrow">{project.category.toUpperCase()} • CASE STUDY</p>

              <h1 className="cs-title paper-title cs-hero-title">
                <PaperCut text={project.title} tone="white" />
                <br />
                <PaperCut text="Coming Soon" tone="pink" />
              </h1>

              <p className="cs-soon-text">
                I'm still putting this case study together — the story,
                the process, and the calls worth talking about. Check back
                soon!
              </p>

              <Link to="/#other-projects" className="cs-soon-link">
                See other projects <b aria-hidden="true">→</b>
              </Link>
            </div>

            <div className="cs-hero-visual">
              <div className="cs-hero-photo">
                <figure className="cs-polaroid" style={{ "--tilt": "2deg" }}>
                  <div className="cs-polaroid-image">
                    {project.image ? (
                      <ProjectImage src={project.image} alt={project.title} />
                    ) : (
                      <div className="image-fallback" />
                    )}
                  </div>
                </figure>
              </div>

              <p className="cs-hand-note">work in progress ♡</p>
            </div>
          </div>
        </section>

        <div className="cs-tape" aria-hidden="true" />
      </main>
    </div>
  )
}

export default ComingSoon
