import PageBody from "./PageBody"
import { RingPairs } from "./Rings"

// [id, left (× cover width), width, height, rise (× card size)]
// [id, left (share of the cover's width), width, height, how far it stands above the cover (in card widths),
//  left in card widths from the cover's centre (narrow; the desktop arrangement on a 1440×900 screen)]
const CARDS = [
  ["tk1", 0.03, 0.96, 1.04, 0.8, -1.38],
  ["tk2", 0.36, 0.9, 0.66, 0.52, -0.41],
  ["tk4", 0.65, 0.98, 0.86, 0.7, 0.44],
]

// Cards tucked into the closed journal, peeking out above the cover
export function TuckedCards({ g }) {
  const style = (id, r) => {
    const c = CARDS.find((x) => x[0] === id)
    return {
      "--r": r,
      display: "block",
      width: g.cardW * c[2] + "px",
      height: g.cardW * c[3] + "px",
      // wide: spread along the cover. Narrow (phone, tablet): kept as the same overlapping cluster as on
      // desktop, measured in card widths from the cover's centre, so a wide tablet cover doesn't pull them apart
      left: (g.m === "narrow" ? g.coverX + g.coverW / 2 + c[5] * g.cardW : g.coverX + g.coverW * c[1]) + "px",
      top: -g.cardW * c[4] + "px",
    }
  }
  return (
    <>
      <div className="tuck tk-photo" id="tk1" style={style("tk1", "-3deg")}>
        <div><img src="/assets/cover-photo.jpg" alt="Rhea" /></div>
        <svg className="clip" viewBox="0 0 20 56" aria-hidden="true">
          <path d="M6 44V10a4 4 0 0 1 8 0v38a6 6 0 0 1-12 0V16" fill="none" stroke="#9A9696" strokeWidth="2.4" />
        </svg>
      </div>
      <div className="tuck tk-note" id="tk2" style={style("tk2", "4deg")}>
        <div><b>Currently</b>iOS Developer Intern at Apple Developer Academy</div>
      </div>
      <div className="tuck tk-map" id="tk4" style={style("tk4", "-4deg")}>
        <div><span>Bogor,{"\u00a0"}Indonesia<i> • </i>GMT{"\u00a0"}+7</span></div>
      </div>
    </>
  )
}

// The cover's stitching: long rounded dashes, sized from the reference drawing (1290×1592 cover)
function Stitch({ w, h }) {
  const s = h / 1592
  const [l, r, t, b] = [0.027 * w, w - 0.039 * w, 0.031 * h, h - 0.031 * h]
  const [ri, ro] = [38 * s, 80 * s]
  const d = `M${l + ri} ${t}H${r - ro}A${ro} ${ro} 0 0 1 ${r} ${t + ro}V${b - ro}A${ro} ${ro} 0 0 1 ${r - ro} ${b}H${l + ri}A${ri} ${ri} 0 0 1 ${l} ${b - ri}V${t + ri}A${ri} ${ri} 0 0 1 ${l + ri} ${t}Z`
  return (
    <svg className="stitch" width={w} height={h} aria-hidden="true">
      <path d={d} fill="none" stroke="#FFD3DD" strokeWidth={Math.max(2, 5 * s)} strokeDasharray={`${30 * s} ${24 * s}`} strokeLinecap="round" />
    </svg>
  )
}

// The cover swings on a hinge: about the spine on desktop (over to the left, where its inside
// becomes the left felt with the first page on it), over the top rings on phone and tablet
// (up and round to the back). The hinge is turned by Journal; `state` is "closed", "turning"
// or "open" (folded away and hidden). While it turns, the desktop cover carries the left page
// (leftPage) on its inside, and the bookmarks that cross over ride on it: `front` on the outside,
// `back` on the inside.
function Cover({ g, onOpen, hingeRef, state, leftPage, front, back }) {
  function onKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onOpen()
    }
  }
  const wide = g.m === "wide"
  return (
    <div
      ref={hingeRef}
      className={"cover-hinge" + (state === "open" ? " gone" : "")}
      style={{ left: g.coverX + "px", width: g.coverW + "px", bottom: (wide ? 0 : g.pb - 4) + "px", transformOrigin: wide ? "0 50%" : "50% 0" }}
    >
      {front}
      <div
        className="cover"
        tabIndex={state === "closed" ? 0 : -1}
        role="button"
        aria-label="Open Rhea's portfolio"
        aria-hidden={state !== "closed"}
        onClick={onOpen}
        onKeyDown={onKeyDown}
      >
        {wide && <Stitch w={g.coverW} h={g.h} />}
        <div className="cover-rings" aria-hidden="true" style={{ left: g.pl + 0.14 * g.pw + "px", width: 0.72 * g.pw + "px", right: "auto" }}>
          <RingPairs vertical />
        </div>
        <div className="cover-t"><span className="ct1">Rhea<i>‘s</i></span><span className="ct2">Portfolio</span></div>
        <div className="strap" aria-hidden="true" />
        <div className="cover-hint">Pick a chapter to open</div>
      </div>
      <div className="cover-back" aria-hidden="true">
        {back}
        {wide && (
          <div className="face cb-page" style={{ left: g.pl + "px", top: g.pt + "px", width: g.pw + "px", height: g.ph + "px" }}>
            {state === "turning" && leftPage != null && <PageBody index={leftPage} mode={g.m} size={`${g.pw}x${g.ph}`} still />}
          </div>
        )}
      </div>
    </div>
  )
}

export default Cover
