import ProjectCard from "./ProjectCard"
import ScrollRow from "./ScrollRow"
import SectionHeading from "./SectionHeading"
import { selectedProjects } from "../data/projects"

const services = [
  "Research",
  "Wireframing",
  "UI/UX Design",
  "Prototyping",
  "Design Systems",
]

function SelectedWork() {
  return (
    <section id="work" className="selected-work">

      <div className="work-heading">

        <SectionHeading
          number="01"
          stacked
          lines={[
            { text: "Selected", tone: "white" },
            { text: "Work", tone: "pink" },
          ]}
        />

        <div className="work-description">
          <p>
            A selection of projects across enterprise
            systems, mobile apps, and product design
            competitions.
          </p>

          <a href="#other-projects">
            VIEW ALL PROJECTS →
          </a>
        </div>

        <div className="work-services">
          <p>ALL DESIGN. ALL REAL.</p>

          <ul>
            {services.map((service) => (
              <li key={service}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.5l3 3 5-6" />
                </svg>
                {service}
              </li>
            ))}
          </ul>
        </div>

      </div>

      <ScrollRow className="project-grid" label="Selected projects">
        {selectedProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ScrollRow>

      <div className="section-tail tail-work" aria-hidden="true" />

    </section>
  )
}

export default SelectedWork
