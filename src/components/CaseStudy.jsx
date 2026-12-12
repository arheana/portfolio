import { Fragment, useEffect } from "react"
import { Link } from "react-router-dom"
import ProjectImage from "./ProjectImage"
import PaperCut from "./PaperCut"
import CaseTopbar from "./CaseTopbar"
import ScrollRow from "./ScrollRow"
import macScreen from "../design/mac-screen.png"
import "../index.css"
import "../shared.css"
import "../case.css"

// Layout basis: src/design/projects-detail-design.png (1440px wide).
// Every project page renders through this, fed by one entry of data/caseStudies.

// Paper cut-out strips; `tones` cycles over the lines (first line, second line, ...).
// `stacked` puts every strip on its own line.
function TornTitle({ as: Tag = "h2", lines, tones, stacked = false, className = "" }) {
  return (
    <Tag className={`cs-title paper-title ${className}`}>
      {lines.map((text, i) => (
        <Fragment key={text}>
          {stacked && i > 0 && <br />}
          <PaperCut text={text} tone={tones[i % tones.length]} />{" "}
        </Fragment>
      ))}
    </Tag>
  )
}

function StepNumber({ n }) {
  return (
    <span className="cs-step-number">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M21 3C31 3 38 11 37 21C36 31 28 38 19 37C9 36 2 28 3 18C4 9 12 3 24 5" />
      </svg>
      <b>{n}</b>
    </span>
  )
}

// `mockup`: the image is already a device mockup (transparent PNG), so it gets
// no white frame, only a drop shadow that follows the device.
// `video` plays a screen recording inside the blank-screen laptop frame
// (src/design/mac-screen.png) instead of showing a still image.
function Polaroid({ src, video, alt, caption, tilt = 0, mockup = false }) {
  return (
    <figure
      className={`cs-polaroid ${mockup ? "is-mockup" : ""}`}
      style={{ "--tilt": `${tilt}deg` }}
    >
      <div className="cs-polaroid-frame">
        <div className="cs-polaroid-image">
          {video ? (
            <div className="cs-device">
              <img src={macScreen} alt="" draggable="false" />
              <video
                className="cs-device-screen"
                src={video}
                aria-label={alt}
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          ) : (
            <ProjectImage src={src} alt={alt} />
          )}
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

// Cover: a device mockup with a transparent background, shown as is; the drop
// shadow follows the device's outline. `screen` puts a flat image inside the
// blank laptop (mac-screen.png) instead.
function HeroCover({ src, alt, screen = false }) {
  return (
    <div className="cs-cover">
      {screen ? (
        <div className="cs-device">
          <img src={macScreen} alt="" draggable="false" />
          <img className="cs-device-screen" src={src} alt={alt} draggable="false" />
        </div>
      ) : (
        <ProjectImage src={src} alt={alt} />
      )}
    </div>
  )
}

function Paragraphs({ items, className }) {
  return items?.map((text, i) => (
    <p key={i} className={className}>{text}</p>
  ))
}

function Hero({ study }) {
  const { hero } = study

  return (
    <section className="cs-hero">
      <Link to="/#work" className="cs-back">
        <span aria-hidden="true">←</span> BACK TO WORK
      </Link>

      <div className="cs-hero-grid">
        <div className="cs-hero-text">
          <p className="cs-eyebrow">{hero.eyebrow}</p>

          <TornTitle
            as="h1"
            lines={hero.title}
            tones={["white", "pink"]}
            stacked
            className="cs-hero-title"
          />

          <dl className="cs-meta">
            {hero.meta.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cs-hero-visual">
          <div className="cs-tools">
            {hero.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>

          <HeroCover src={hero.cover} alt={hero.coverAlt} screen={hero.screen} />

          <p className="cs-hand-note">{hero.note}</p>
        </div>
      </div>
    </section>
  )
}

function Story({ story }) {
  return (
    <section className="cs-story">
      <div className="cs-story-grid">
        <div className="cs-story-main">
          <TornTitle
            lines={["The Story", "Behind It"]}
            tones={["cream", "pink"]}
          />
          <Paragraphs items={story.paragraphs} className="cs-story-lead" />
        </div>

        <div className="cs-story-side">
          <p className="cs-script-label">{story.sideLabel}</p>
          <Paragraphs items={story.side} />
        </div>
      </div>
    </section>
  )
}

function Challenge({ challenge }) {
  return (
    <section className="cs-challenge">
      <div className="cs-challenge-grid">
        <div>
          <TornTitle
            lines={challenge.title}
            tones={["cream", "pink"]}
            stacked={challenge.title.join(" ").length > 26}
          />
          <p className="cs-challenge-sub">{challenge.subtitle}</p>
          <Paragraphs items={challenge.paragraphs} />
        </div>

        {challenge.tags && (
          <ul className="cs-tags">
            {challenge.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="section-tail cs-challenge-tail" aria-hidden="true" />
    </section>
  )
}

function Process({ process }) {
  return (
    <section className="cs-process">
      <div className="cs-wrap">
        <TornTitle
          lines={["How the Work", "Unfolded"]}
          tones={["white", "pink"]}
        />

        {process.method && (
          <ol className="cs-method">
            {process.method.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}

        <div className="cs-steps">
          {process.steps.map((step, i) => (
            <article
              key={step.title}
              className={`cs-step ${i % 2 ? "reverse" : ""}`}
            >
              <figure className="cs-step-visual" style={{ "--tilt": `${i % 2 ? 1.5 : -1.5}deg` }}>
                <div className="cs-step-image">
                  <ProjectImage src={step.image} alt={step.alt} />
                </div>
                {step.caption && <figcaption>{step.caption}</figcaption>}
              </figure>

              <div className="cs-step-copy">
                <h3 className="cs-subtitle">
                  <StepNumber n={String(i + 1).padStart(2, "0")} />
                  <span className="cs-highlight">{step.title}</span>
                </h3>

                <Paragraphs items={step.paragraphs} />

                {step.chips && (
                  <ul className="cs-chips">
                    {step.chips.map((chip, j) => (
                      <li key={chip + j}>{chip}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Call({ call }) {
  return (
    <article className="cs-call">
      <header className="cs-call-head">
        <h3 className="cs-subtitle">
          <span className="cs-star" aria-hidden="true">★</span>
          <span className="cs-highlight">{call.title}</span>
        </h3>
        <Paragraphs items={call.paragraphs} />
      </header>

      {/* problem and my solution side by side, split by a thin rule */}
      {call.split && (
        <div className="cs-split">
          <div>
            <p className="cs-script-label">the problem ↓</p>
            <Paragraphs items={call.split.problem} />
          </div>
          <div className="cs-split-solution">
            <p className="cs-script-label">what I did ↓</p>
            <Paragraphs items={call.split.solution} />
          </div>
        </div>
      )}

      {call.quote && (
        <blockquote className="cs-quote">
          <span>{call.quote.label}</span>
          <p>{call.quote.text}</p>
        </blockquote>
      )}

      {call.steps && (
        <ol className={`cs-cards ${call.flow ? "flow" : ""}`}>
          {call.steps.map((step, i) => (
            <li key={step.title} data-joiner={step.joiner}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h4>{step.title}</h4>
              {step.text && <p>{step.text}</p>}
            </li>
          ))}
        </ol>
      )}

      {call.stat && (
        <div className="cs-stat">
          <span>{call.stat.label}</span>
          <strong>{call.stat.value}</strong>
          <p>{call.stat.text}</p>
        </div>
      )}

      <Paragraphs items={call.after} className="cs-call-after" />

      {/* photos stay on one row; more than fit scroll sideways */}
      {call.shots && (
        <ScrollRow
          className={`cs-shots count-${Math.min(call.shots.length, 3)}`}
          label={`${call.title} — screens`}
        >
          {call.shots.map((shot, i) => (
            <div key={shot.caption} className="cs-shot">
              <Polaroid
                src={shot.src}
                video={shot.video}
                alt={shot.alt ?? shot.caption}
                caption={shot.caption}
                tilt={call.mockups ? 0 : [-1.2, 0.6, -0.4][i % 3]}
                mockup={call.mockups}
              />
              {shot.text && <p>{shot.text}</p>}
            </div>
          ))}
        </ScrollRow>
      )}

      {call.intent && (
        <div className="cs-intent">
          <span>{call.intent.label}</span>
          <p className="cs-intent-text">{call.intent.text}</p>
          {call.intent.note && <p>{call.intent.note}</p>}
        </div>
      )}
    </article>
  )
}

function Calls({ calls }) {
  return (
    <section className="cs-calls">
      <div className="cs-wrap">
        <TornTitle lines={calls.title} tones={["white", "pink"]} />

        {calls.items.map((call) => (
          <Call key={call.title} call={call} />
        ))}
      </div>
    </section>
  )
}

function Reflection({ outcomes, reflection }) {
  return (
    <section className="cs-reflection">
      <div className="section-tail cs-reflection-head" aria-hidden="true" />

      <div className="cs-reflection-inner">
        {outcomes && (
          <div className="cs-outcomes">
            <p className="cs-label">WHAT IT BECAME</p>

            <ol>
              {outcomes.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="cs-reflection-grid">
          <div className="cs-reflection-copy">
            <p className="cs-label">REFLECTION</p>

            <TornTitle
              lines={reflection.heading}
              tones={["cream", "pink"]}
              className="cs-reflection-title"
            />

            <Paragraphs items={reflection.paragraphs} />

            {reflection.learnings && (
              <div className="cs-learnings">
                {reflection.paragraphs && (
                  <p className="cs-label">WHAT I LEARNED</p>
                )}

                {reflection.learnings.map(({ lead, text }) => (
                  <p key={lead}>
                    <strong>{lead}</strong> {text}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="cs-note-wrap">
            <blockquote className="cs-note">
              <p>“{reflection.note}”</p>
              <footer>— A NOTE TO SELF</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

function CaseStudy({ study, next }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [study.id])

  return (
    <div className="cs">
      <CaseTopbar name={study.name} />

      <main>
        <Hero study={study} />
        <div className="cs-tape" aria-hidden="true" />
        <Story story={study.story} />
        <Challenge challenge={study.challenge} />
        <Process process={study.process} />
        <Calls calls={study.calls} />
        <Reflection outcomes={study.outcomes} reflection={study.reflection} />
      </main>

      <Link to={`/projects/${next.id}`} className="cs-next">
        <div>
          <p>NEXT PROJECT</p>
          <h2>{next.name}</h2>
        </div>

        <span>
          View case study <b aria-hidden="true">→</b>
        </span>
      </Link>
    </div>
  )
}

export default CaseStudy
