import { Link } from "react-router-dom"

// Sticky bar at the top of every project page: logo home + breadcrumb.
function CaseTopbar({ name }) {
  return (
    <header className="cs-topbar">
      <Link to="/" className="cs-logo">
        Rhea
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />
        </svg>
      </Link>

      <p className="cs-crumbs">
        <Link to="/#work">Selected Work</Link>
        <span aria-hidden="true">/</span>
        <b>{name}</b>
      </p>
    </header>
  )
}

export default CaseTopbar
