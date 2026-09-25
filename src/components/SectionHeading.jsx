// Hand-drawn circled number + paper cut-out title, shared by the home sections.
// `stacked` puts each strip on its own line with a pink underline below.
// `lines` is an array of { text, tone: "white" | "pink" } — one paper strip each.
import PaperCut from "./PaperCut"

function SectionHeading({ number, lines, stacked = false }) {
  return (
    <div className="section-title">

      <span className="section-number">
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <path d="M43 5C63 3 80 20 78 42C76 65 55 81 34 77C13 73 3 52 9 33C15 15 33 7 55 10" />
        </svg>
        <b>{number}</b>
      </span>

      <h2 className={`paper-title ${stacked ? "stacked" : ""}`}>
        {lines.map(({ text, tone }) => (
          <PaperCut key={text} text={text} tone={tone} />
        ))}
        {stacked && <i className="title-underline" />}
      </h2>

    </div>
  )
}

export default SectionHeading
