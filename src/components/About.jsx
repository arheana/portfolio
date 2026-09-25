import SectionHeading from "./SectionHeading"
import {
  aboutText,
  experience,
  achievements,
  awardsHeadline,
  awardsMore,
} from "../data/about"

function About() {
  return (
    <section id="about" className="about">

      <div className="about-head">
        <SectionHeading
          number="02"
          lines={[{ text: "About me", tone: "pink" }]}
        />
      </div>

      <div className="about-body">

        <div className="about-text">
          <p className="about-lead">{aboutText.lead}</p>

          {aboutText.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <a
            href={aboutText.linkHref}
            target="_blank"
            rel="noreferrer"
          >
            {aboutText.linkLabel} →
          </a>
        </div>

        <div className="about-columns">

          <div className="experience">
            <h3 className="column-label">EXPERIENCE</h3>

            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.role + job.company}>
                  <p className="timeline-period">{job.period}</p>
                  <h4>{job.role}</h4>
                  <p className="timeline-company">{job.company}</p>
                  <p className="timeline-text">{job.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="achievements">
            <h3 className="column-label">
              RECOGNITION &amp; ACHIEVEMENTS
            </h3>

            <p className="awards-headline">
              <span>{awardsHeadline}</span>
            </p>

            <ul>
              {achievements.map((item) => (
                <li key={item.title} className="achievement">
                  <span className="achievement-icon" aria-hidden="true">
                    ★
                  </span>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.meta}</p>
                  </div>

                  <span className="achievement-badge">
                    {item.badge}
                  </span>
                </li>
              ))}
            </ul>

            <a
              className="awards-more"
              href={awardsMore.href}
              target="_blank"
              rel="noreferrer"
            >
              <span>{awardsMore.label}</span> →
            </a>
          </div>

        </div>

      </div>

    </section>
  )
}

export default About
