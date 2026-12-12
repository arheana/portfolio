import { SECTIONS } from "../../data/journal"
import { CLOSED_TABS, closedStack, SHEET_EDGES, tabPos, tabStyle } from "./geometry"

// Chapter tabs. side(i) is "l" or "r"; on phone and tablet they hang under the paper instead, and
// once the book is open the open chapter's tab drops below the binder.
function Tabs({ g, side, active, pulse, hidden, animate, onPick }) {
  const closedWide = g.m === "wide" && !g.open
  return (
    <div className={"tabs" + (animate ? " anim" : "")} role="tablist" aria-label="Chapters">
      {closedWide && <Sheets g={g} />}
      {SECTIONS.map((s, i) => {
        // the closed cover shows the first four chapters, like the paper journal
        if (closedWide && i >= CLOSED_TABS) return null
        const sd = side(i)
        const cls = [
          "tab",
          "t" + i,
          g.m !== "narrow" && sd,
          g.m === "narrow" && g.ntabs.wrap && "wrap",
          i === active && "on",
          pulse && i === 0 && "pulse",
          hidden.includes(i) && "hidden-tab",
        ]
        return (
          <button
            key={s.name}
            className={cls.filter(Boolean).join(" ")}
            style={tabStyle(g, i, sd, side)}
            role="tab"
            aria-selected={i === active}
            onClick={() => onPick(i)}
          >
            <span className="tab-l">{s.name}</span>
          </button>
        )
      })}
    </div>
  )
}

// the back cover and a few page edges peeking out past the closed cover
function Sheets({ g }) {
  const c = closedStack(g)
  const half = g.coverX + g.coverW / 2
  const sheets = SHEET_EDGES.map((edge, k) => (
    <div
      key={k}
      className="sheet"
      aria-hidden="true"
      style={{ left: half + "px", width: g.coverW / 2 + edge * c.s + "px", top: (10 + 6 * k) * c.s + "px", bottom: (10 + 6 * k) * c.s + "px", zIndex: 10 - 2 * k }}
    />
  ))
  return (
    <>
      <div className="back-cover" aria-hidden="true" style={{ left: half + "px", width: g.coverW / 2 + 48 * c.s + "px", top: 6 * c.s + "px", bottom: 0 }} />
      {sheets}
    </>
  )
}

// A copy of a tab riding on a turning page, so the tab turns with its page.
// offsetX is the page's left edge inside the spread.
export function TabCopy({ g, i, side, offsetX }) {
  const p = tabPos(g, i, side)
  const style = {
    ...tabStyle(g, i, side),
    left: p.left - g.pl - offsetX + "px",
    top: p.top - g.pt + "px",
    clipPath: `inset(0 0 0 ${p.inset || 0}px)`,
    transition: "none",
  }
  return (
    <button className={`tab t${i}` + (side ? " " + side : "")} style={style} tabIndex={-1} aria-hidden="true">
      <span className="tab-l">{SECTIONS[i].name}</span>
    </button>
  )
}

export default Tabs

// Copies of tabs that ride on the cover while it swings (opening / closing). G is the layout the
// copies are laid out in; transform places that layout inside the cover (see flipLayer).
export function RideTabs({ G, tabs, side, transform }) {
  if (!tabs.length) return null
  const sideOf = (j) => (tabs.includes(j) ? side : "r")
  return (
    <div className="ride" aria-hidden="true" style={{ transform }}>
      {tabs.map((i) => (
        <button key={i} className={`tab t${i}` + (G.m === "wide" ? " " + side : G.ntabs.wrap ? " wrap" : "")} style={{ ...tabStyle(G, i, side, sideOf), transition: "none" }} tabIndex={-1}>
          <span className="tab-l">{SECTIONS[i].name}</span>
        </button>
      ))}
    </div>
  )
}
