import { useContext } from "react"
import { JournalContext } from "./JournalContext"
import ProjectArt from "./ProjectArt"

// Selected Work / Other Projects page. The whole page is the link to the case study —
// there's no "View project" button.
function ProjectPage({ page: o, still }) {
  const { openCase } = useContext(JournalContext)
  const al = o.align || "left"

  function onClick(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    openCase(o.key, e.currentTarget.querySelector(".art2") || e.currentTarget.closest(".pg"))
  }

  const [lead, point] = Array.isArray(o.title) ? o.title : [null, o.title]
  const plainTitle = [lead, point].filter(Boolean).join(" ")

  const body = (
    <>
      {/* every project page keeps the same rhythm: a logo row (empty when there's no logo),
          a two-line title, an artwork slot of one height, the KPI capsules, then the description */}
      {o.logo ? <img className="pj-logo" src={`/assets/${o.logo}`} alt={o.logoAlt} /> : <span className="pj-logo" aria-hidden="true" />}
      <h3 className="pj-t"><span>{lead && <>{lead} </>}<em>{point}</em></span></h3>
      <div className="pj-slot"><ProjectArt artKey={o.key} color={o.color} skills={o.skills} still={still} /></div>
      <span className="tap-note">Tap to read the story ↗</span>
      <ul className="pj-c" style={{ "--pc": o.mc }}>
        {o.kpis.map((k, i) => <li key={i}><b>{k[0]}</b> {k[1]}</li>)}
      </ul>
      <p className="pj-d">{o.desc}</p>
    </>
  )

  return (
    <div className={`pj ${al}`}>
      <span className={`ribbon ${al}`}>{o.tag}</span>
      {o.nolink ? (
        <div className="proj">{body}</div>
      ) : (
        <a className="proj view" href={`/work/${o.key}`} data-case={o.key} aria-label={`Open the ${plainTitle} case study`} onClick={onClick}>
          {body}
        </a>
      )}
    </div>
  )
}

export default ProjectPage
