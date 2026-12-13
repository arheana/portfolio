import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { CASES, CASE_ORDER } from "../../data/journal"
import { caseStudies } from "../../data/caseStudies"
import macScreen from "../../design/mac-screen.png"
import ProjectArt from "./ProjectArt"
import "../../case-study.css"

// cases whose detail page opens on its own designed hero image rather than the book artwork
const OWN_HERO = new Set(["singkron", "openapp"])

function study(key) {
  return caseStudies.find((s) => s.id === CASES[key].id)
}

function Paragraphs({ items, className }) {
  return items?.map((text, i) => <p key={i} className={className}>{text}</p>)
}

// Two-part titles: the lead-in in the soft roman, the point in ink italic ("Where it got *complicated*")
function Title({ lines }) {
  return <>{lines[0]} <i>{lines[1]}</i></>
}

// "THE KEY INSIGHT" → "The key insight"
function sentence(text) {
  const t = text.toLowerCase()
  return t.charAt(0).toUpperCase() + t.slice(1)
}

// "my contribution ↓" → "My contribution"
function label(text) {
  const t = text.replace(/\s*↓\s*$/, "")
  return t.charAt(0).toUpperCase() + t.slice(1)
}

// The image, or the striped placeholder naming it while the file doesn't exist yet
function CaseImage({ src, alt }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <span className="c-hero">{alt}</span>
  return <img className="c-img" src={src} alt={alt} loading="lazy" draggable="false" onError={() => setFailed(true)} />
}

// A self-contained animated page (public/flows/*.html), laid out at its design size and scaled to the column
function Flow({ src, w, h, alt, interactive }) {
  const [scale, setScale] = useState(0)
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={ref} className="c-flow" style={{ aspectRatio: `${w}/${h}` }}>
      <iframe src={src} title={alt} scrolling="no" tabIndex={interactive ? 0 : -1} className={interactive ? "live" : undefined} loading="lazy" style={{ width: w, height: h, transform: `scale(${scale})` }} />
    </div>
  )
}

// a screen inside the blank laptop (src/design/mac-screen.png): an image, or a looping recording
function Laptop({ src, video, alt }) {
  return (
    <div className="c-device">
      <img src={macScreen} alt="" draggable="false" />
      {video
        ? <video className="c-device-screen" src={video} aria-label={alt} autoPlay muted loop playsInline preload="metadata" />
        : <img className="c-device-screen" src={src} alt={alt} loading="lazy" draggable="false" />}
    </div>
  )
}

// Every section opens with its serif statement on a hairline
function SectionHead({ children, note }) {
  return (
    <header className="c-sec-h">
      <h2 className="c-h2">{children}</h2>
      {note && <p className="c-note">{note}</p>}
    </header>
  )
}

// a statement on the left, its explanation on the right
function Split({ left, children }) {
  return (
    <div className="c-split">
      <div className="c-split-l">{left}</div>
      <div className="c-split-r">{children}</div>
    </div>
  )
}

// line icons for the learnings, drawn on a 24 grid in the accent colour
const LEARN_ICONS = {
  // layers: the structure underneath the screen
  system: <><path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" /><path d="m3 12 9 4.5 9-4.5" /><path d="m3 16.5 9 4.5 9-4.5" /></>,
  // a repeated grid: the same pattern everywhere
  pattern: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  // two people: working with the team
  // a tick in a circle: checked with users
  test: <><circle cx="12" cy="12" r="8.5" /><path d="m8.5 12.2 2.4 2.4 4.6-5" /></>,
  // a signpost: showing the way
  guide: <><path d="M12 3v18" /><path d="M5 6.5h11l3 2.5-3 2.5H5z" /></>,
  team: <><circle cx="9" cy="8" r="3.2" /><path d="M3 19.5c.6-3.3 3-5.3 6-5.3s5.4 2 6 5.3" /><circle cx="16.8" cy="9" r="2.5" /><path d="M16.4 14.3c2.4.1 4.2 1.8 4.6 4.7" /></>,
}

function LearnIcon({ name }) {
  return (
    <svg className="c-learn-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {LEARN_ICONS[name]}
    </svg>
  )
}

function Why({ label, children }) {
  return <div className="why"><p className="why-t"><em>{sentence(label)}.</em> {children}</p></div>
}

// A real screenshot that is shown plain first; then the rest dims, the changed part is zoomed into and labelled, and it eases back to plain, on a loop while in view
function Marked({ src, alt, mark }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    // plays while the screen is (mostly) in view and starts over each time it comes back
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.75 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  const { label, ...box } = mark
  const pos = Object.fromEntries(Object.entries(box).map(([k, v]) => [k, v + "%"]))
  // zoom in as far as the marked part still fits, then pan it to the middle without showing past the screen's edges
  const zoom = Math.min(1.35, 92 / box.width, 92 / box.height)
  const pan = (start, size) => Math.min(0, Math.max((1 - zoom) * 100, 50 - (start + size / 2) * zoom))
  const to = `translate(${pan(box.left, box.width)}%, ${pan(box.top, box.height)}%) scale(${zoom})`
  return (
    <div ref={ref} className={"c-marked" + (seen ? " seen" : "")}>
      <div className="c-zoom" style={{ "--to": to, "--zoom": zoom }}>
        <CaseImage src={src} alt={alt} />
        <span className="c-mark" style={pos} aria-hidden="true"><em>{label}</em></span>
      </div>
    </div>
  )
}

// A part of a call beside the real screen it's about; sides alternate like the process steps
function Rows({ rows }) {
  return (
    <div className="c-steps stacked c-rows">
      {rows.map((r) => (
        <div key={r.title} className="c-step">
          <figure>
            {r.screens
              ? <div className="c-phones">{r.screens.map((sc) => <CaseImage key={sc.src} src={sc.src} alt={sc.alt} />)}</div>
              : r.video
              ? <Laptop video={r.video} alt={r.alt ?? r.title} />
              : <div className={r.frame ? "c-shot" : undefined}>
                  {r.mark ? <Marked src={r.src} alt={r.alt ?? r.title} mark={r.mark} /> : <CaseImage src={r.src} alt={r.alt ?? r.title} />}
                </div>}
            {r.caption && <figcaption>{r.caption}</figcaption>}
          </figure>
          <div>
            <header><h4 className="c-step-t">{r.title}</h4></header>
            <Paragraphs items={r.paragraphs} className="c-p" />
          </div>
        </div>
      ))}
    </div>
  )
}

// One screen at a time in a sideways strip; arrows on the screen and a count by its title show there's more
function Carousel({ rows }) {
  const ref = useRef(null)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const el = ref.current
    const onScroll = () => {
      const w = el.firstElementChild?.offsetWidth || 1
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      setAt(end ? rows.length - 1 : Math.min(rows.length - 1, Math.round(el.scrollLeft / (w + 24))))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [rows.length])
  const go = (i) => {
    const el = ref.current
    const slide = el.children[Math.max(0, Math.min(rows.length - 1, i))]
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: smooth ? "smooth" : "auto" })
  }
  return (
    <div className="c-carousel">
      <div className="c-car-track" ref={ref} tabIndex={0} aria-label={`${rows.length} screens, scroll sideways`}>
        {rows.map((r, i) => (
          <figure key={r.title} className="c-car-slide">
            {r.video ? <Laptop video={r.video} alt={r.alt ?? r.title} /> : <CaseImage src={r.src} alt={r.alt ?? r.title} />}
            <figcaption>
              <b>{r.title}<span>{i + 1} / {rows.length}</span></b>
              <Paragraphs items={r.paragraphs} />
            </figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className="c-car-btn c-car-prev" onClick={() => go(at - 1)} hidden={at === 0} aria-label="Previous screen">←</button>
      <button type="button" className="c-car-btn c-car-next" onClick={() => go(at + 1)} hidden={at === rows.length - 1} aria-label="Next screen">→</button>
    </div>
  )
}

function Call({ call, n }) {
  const reason = call.reason && (
    <div className="c-reason">{call.reasonTitle && <small>{call.reasonTitle}</small>}<p>{call.reason}</p></div>
  )
  return (
    <article className="c-call">
      {!call.proto && (
        <header className="c-call-h">
          <h3 className="c-h3"><span className="c-n">{n}.</span> {call.title}</h3>
          <Paragraphs items={call.paragraphs} className="c-p" />
        </header>
      )}

      {/* a prototype call: the explanation beside the running prototype */}
      {call.proto && (
        <div className="c-proto-row">
          <div className="c-proto-text">
            <h3 className="c-h3"><span className="c-n">{n}.</span> {call.title}</h3>
            <Paragraphs items={call.paragraphs} className="c-p" />
            {reason}
          </div>
          <div className="c-proto"><Flow {...call.proto} alt={call.title} interactive /></div>
        </div>
      )}

      {/* a wide animated piece under the header, e.g. a map of the screens' parts */}
      {call.flow && <div className="c-callflow"><Flow {...call.flow} alt={call.title} /></div>}

      {call.split && (
        <div className="c-card c-pair">
          <div>
            <h4 className="c-h4">The problem</h4>
            <Paragraphs items={call.split.problem} className="c-p" />
          </div>
          <div>
            <h4 className="c-h4">What I did</h4>
            <Paragraphs items={call.split.solution} className="c-p" />
          </div>
        </div>
      )}

      {call.rows && (call.layout === "carousel" ? <Carousel rows={call.rows} /> : <Rows rows={call.rows} />)}

      {call.lineup && (
        <div className="c-lineup" style={{ "--n": call.lineup.length }}>
          {call.lineup.map((sc, i) => (
            <figure key={sc.src}>
              <CaseImage src={sc.src} alt={sc.alt ?? sc.title} />
              <figcaption><span className="c-idx">{String(i + 1).padStart(2, "0")}</span><b>{sc.title}</b>{sc.text}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {call.metrics && (
        <dl className="c-metrics">
          {call.metrics.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
        </dl>
      )}

      {!call.proto && reason}

      {call.quote && <Why label={call.quote.label}>{call.quote.text}</Why>}

      {call.steps && (
        <ol className="c-list">
          {call.steps.map((s, i) => (
            <li key={s.title}><span className="c-idx">{String(i + 1).padStart(2, "0")}</span><b>{s.title}</b>{s.text && <p>{s.text}</p>}</li>
          ))}
        </ol>
      )}

      {call.stat && (
        <div className="c-stat">
          <b>{call.stat.value}</b>
          <p><strong>{sentence(call.stat.label)}</strong> {call.stat.text}</p>
        </div>
      )}

      {call.after && <div><Paragraphs items={call.after} className="c-p" /></div>}

      {call.shots && (
        <div className="ba">
          {call.shots.map((shot) => (
            <figure key={shot.caption}>
              {shot.video
                ? <Laptop video={shot.video} alt={shot.alt ?? shot.caption} />
                : <CaseImage src={shot.src} alt={shot.alt ?? shot.caption} />}
              <figcaption><b>{shot.caption}</b>{shot.text}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* the intent closes the call in the same labelled box as "Why it matters" */}
      {call.intent && (
        <div className="c-reason">
          <small>{sentence(call.intent.label)}</small>
          <p>{call.intent.text}</p>
          {call.intent.note && <p>{call.intent.note}</p>}
        </div>
      )}
    </article>
  )
}

// Full-screen case study. It sits over the journal; Journal grows it out of the
// project artwork (clip-path) and shrinks it back on close.
function CaseStudyPage({ caseKey, ref, onBack, onNext }) {
  const c = caseKey && CASES[caseKey]
  const s = c && study(caseKey)
  const nextKey = c && CASE_ORDER[(CASE_ORDER.indexOf(caseKey) + 1) % CASE_ORDER.length]
  const { hero, story, challenge, process, calls, outcomes, reflection } = s || {}

  return (
    <div className="case" ref={ref} hidden={!c} style={c ? { "--strip": c.strip } : undefined}>
      {c && (
        <>
          <div className="cbar">
            <button onClick={onBack}>← Back to journal</button>
            <span className="sp" />
            <a href="#">Résumé</a>
            <a href="#">Contact</a>
          </div>
          <main className="cwrap">
            <header className="c-top">
              <h1 className="c-h1"><Title lines={hero.title} /></h1>
              <Paragraphs items={story.paragraphs} className="c-lede" />
            </header>

            <figure className="c-cover">
              {/* the same artwork as the project's page in the book, at the same crop, so the cover
                  the case grows out of is the cover it opens on (Singkron and Open app keep their own hero) */}
              {OWN_HERO.has(caseKey)
                ? (hero.screen ? <Laptop src={hero.cover} alt={hero.coverAlt} /> : <CaseImage src={hero.cover} alt={hero.coverAlt} />)
                : <div className="cv-stage"><div className="pj-slot"><ProjectArt artKey={caseKey} skills={[]} still /></div></div>}
              {hero.note && <figcaption>{hero.note}</figcaption>}
            </figure>

            {/* the facts in one row, then the brief: what I owned beside what made it hard */}
            <dl className="c-details">
              {hero.meta.map((m) => <div key={m.label}><dt>{sentence(m.label)}</dt><dd>{m.value}</dd></div>)}
              <div><dt>Tools</dt><dd>{hero.tools.join(", ")}</dd></div>
              {hero.link && <div><dt>{hero.link.label}</dt><dd><a className="c-link" href={hero.link.href} target="_blank" rel="noreferrer">{hero.link.text} ↗</a></dd></div>}
            </dl>

            <div className="c-overview">
              <div>
                <h2 className="c-card-h">{label(story.sideLabel)}</h2>
                <Paragraphs items={story.side} className="c-p" />
              </div>
              <div>
                <h2 className="c-card-h"><Title lines={challenge.title} /></h2>
                <Paragraphs items={challenge.paragraphs} className="c-p" />
                {challenge.tags && <div className="c-chips">{challenge.tags.map((t) => <span key={t} className="c-chip">{t}</span>)}</div>}
              </div>
            </div>

            <section className="c-sec">
              <SectionHead note={process.method?.join(" → ")}>How the work <i>unfolded</i></SectionHead>
              {process.wide ? (
                <div className="c-wide">
                  {process.steps.map((step, i) => (
                    <article key={step.title}>
                      <header>
                        <span className="c-idx">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="c-step-t">{step.title}</h3>
                      </header>
                      <div className="c-wide-p"><Paragraphs items={step.paragraphs} className="c-p" /></div>
                      <figure>
                        {step.flow ? <Flow {...step.flow} alt={step.alt} /> : <CaseImage src={step.image} alt={step.alt} />}
                        {step.caption && <figcaption>{step.caption}</figcaption>}
                      </figure>
                    </article>
                  ))}
                </div>
              ) : (
              <div className={"c-steps" + (process.stacked ? " stacked" : "")}>
                {process.steps.map((step, i) => (
                  <div key={step.title} className="c-step">
                    <figure>
                      {step.flow ? <Flow {...step.flow} alt={step.alt} /> : <CaseImage src={step.image} alt={step.alt} />}
                      {step.caption && <figcaption>{step.caption}</figcaption>}
                    </figure>
                    <div>
                      <header>
                        <span className="c-idx">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="c-step-t">{step.title}</h3>
                      </header>
                      <Paragraphs items={step.paragraphs} className="c-p" />
                      {step.chips && <div className="c-chips">{step.chips.map((ch, j) => <span key={ch + j} className="c-chip">{ch}</span>)}</div>}
                    </div>
                  </div>
                ))}
              </div>
              )}
            </section>

            <section className="c-sec band">
              <SectionHead><Title lines={calls.title} /></SectionHead>
              {calls.items.map((call, i) => <Call key={call.title} call={call} n={i + 1} />)}
            </section>

            <section className="c-sec">
              <SectionHead>What it <i>became</i></SectionHead>
              {outcomes[0].from ? (
                <ul className="c-shift">
                  {outcomes.map((o) => (
                    <li key={o.title}>
                      <s>{o.from}</s>
                      <span className="c-shift-arr" aria-hidden="true">→</span>
                      <b>{o.title}</b>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="c-impact">
                  {outcomes.map((o) => <div key={o.title}><h3>{o.title}</h3><p>{o.text}</p></div>)}
                </div>
              )}
            </section>

            <section className="c-sec band">
              <SectionHead><Title lines={reflection.heading} /></SectionHead>
              {reflection.next ? (
                <>
                  <div className="c-next">
                    <small>Next time</small>
                    <p>{reflection.next.text}</p>
                    {reflection.next.note && <p className="c-p">{reflection.next.note}</p>}
                  </div>
                  <div className="c-learned-h"><small>Learned</small></div>
                  <div className="c-learned">
                    {reflection.learnings.map((l) => (
                      <div key={l.lead}>{l.icon && <LearnIcon name={l.icon} />}<b>{l.lead}</b><p>{l.text}</p></div>
                    ))}
                  </div>
                </>
              ) : reflection.learnings && !reflection.paragraphs ? (
                // the takeaway quote leads, and each lesson gets its own card below it
                <>
                  {reflection.note && <blockquote className="quote c-takeaway">{reflection.note}</blockquote>}
                  <div className="c-learned c-learned-solo">
                    {reflection.learnings.map((l) => (
                      <div key={l.lead}>{l.icon && <LearnIcon name={l.icon} />}<b>{l.lead}</b><p>{l.text}</p></div>
                    ))}
                  </div>
                </>
              ) : (
              <Split left={<blockquote className="quote">{reflection.note}</blockquote>}>
                <Paragraphs items={reflection.paragraphs} className="c-p" />
                {reflection.learnings && (
                  <div className="c-learn">
                    {reflection.paragraphs && <h4 className="c-h4">What I learned</h4>}
                    {reflection.learnings.map((l) => <p key={l.lead}><b>{l.lead}</b> {l.text}</p>)}
                  </div>
                )}
              </Split>
              )}
            </section>

            <button className="next" onClick={() => onNext(nextKey)}>
              <div><small>Next project</small><span>{study(nextKey).name}</span></div>
              <em aria-hidden="true">→</em>
            </button>
          </main>
        </>
      )}
    </div>
  )
}

export default CaseStudyPage
