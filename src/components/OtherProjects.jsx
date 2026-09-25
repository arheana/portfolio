import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import SectionHeading from "./SectionHeading"
import ProjectImage from "./ProjectImage"
import { otherProjects } from "../data/projects"
import vinyl from "../design/vinyl.png"

const COUNT = otherProjects.length
const HALF = Math.floor(COUNT / 2)
const DRAG_THRESHOLD = 40
const DEGREES_PER_STEP = 70

// Position of card `index` relative to the centred one: 0 = centre,
// ±1 = neighbours, anything further is hidden.
function offsetFor(index, position) {
  return ((((index - position) % COUNT) + COUNT + HALF) % COUNT) - HALF
}

function OtherProjects() {
  // Unbounded step counter, so the vinyl keeps turning the same way.
  const [position, setPosition] = useState(0)
  const drag = useRef(null)
  const wheelLock = useRef(false)

  const go = (delta) => setPosition((p) => p + delta)

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, moved: false }
  }

  const onPointerMove = (e) => {
    if (drag.current && Math.abs(e.clientX - drag.current.x) > 6) {
      drag.current.moved = true
    }
  }

  const onPointerUp = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > DRAG_THRESHOLD) go(dx < 0 ? 1 : -1)
  }

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(1)
    if (e.key === "ArrowLeft") go(-1)
  }

  // Only react to sideways wheel/trackpad gestures, never hijack page scroll.
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || wheelLock.current) return
    wheelLock.current = true
    go(e.deltaX > 0 ? 1 : -1)
    setTimeout(() => { wheelLock.current = false }, 450)
  }

  return (
    <section id="other-projects" className="other-projects">

      <div className="section-tail tail-projects" aria-hidden="true" />

      <div className="other-heading">
        <SectionHeading
          number="03"
          lines={[
            { text: "Other", tone: "white" },
            { text: "Projects", tone: "pink" },
          ]}
        />

        <p className="scroll-hint" aria-hidden="true">
          <span>scroll to see more</span>
          <svg viewBox="0 0 90 60">
            <path d="M6 8C30 2 62 6 74 30C78 38 78 44 76 50" />
            <path d="M66 42L76 52L86 40" />
          </svg>
        </p>
      </div>

      <div
        className="vinyl-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Other projects — drag or use the arrow keys"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null }}
      >

        <img
          className="vinyl"
          src={vinyl}
          alt=""
          draggable="false"
          style={{
            transform: `translateX(-50%) rotate(${position * -DEGREES_PER_STEP}deg)`,
          }}
        />

        <button
          type="button"
          className="vinyl-arrow vinyl-prev"
          aria-label="Previous project"
          onClick={() => go(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        <button
          type="button"
          className="vinyl-arrow vinyl-next"
          aria-label="Next project"
          onClick={() => go(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {otherProjects.map((project, index) => {
          const offset = offsetFor(index, position)
          const far = Math.abs(offset) > 1

          return (
            <article
              key={project.id}
              className={
                "mini-project" +
                (offset === 0 ? " is-active" : "") +
                (far ? " is-far" : "")
              }
              style={{ "--offset": offset }}
              aria-hidden={offset !== 0}
              onClick={() => {
                if (!drag.current?.moved && offset !== 0 && !far) go(offset)
              }}
            >
              <div className="mini-image">
                <ProjectImage src={project.image} alt={project.title} />
              </div>

              <div className="mini-info">
                <p className="project-company">{project.category}</p>
                <h3>{project.title}</h3>
              </div>

              {/* the centred card opens its project (or a coming-soon page) */}
              {offset === 0 && (
                <Link
                  to={`/projects/${project.id}`}
                  className="mini-link"
                  aria-label={`Open ${project.title}`}
                  onClick={(e) => {
                    if (drag.current?.moved) e.preventDefault()
                  }}
                />
              )}
            </article>
          )
        })}

      </div>

    </section>
  )
}

export default OtherProjects
