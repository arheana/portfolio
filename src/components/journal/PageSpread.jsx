import { useLayoutEffect, useRef } from "react"
import { PAGES, SECTIONS } from "../../data/journal"
import { movingTabs, pagesOf, viewCount } from "./geometry"
import PageBody from "./PageBody"
import Rings from "./Rings"
import { TabCopy } from "./Tabs"

const EASE = "cubic-bezier(.45,.05,.3,1)"

// What the turning leaf carries, and what's visible under it, for a flip
function flipPlan(flip, g) {
  const fwd = flip.to > flip.from
  const from = pagesOf(flip.from, g.m)
  const to = pagesOf(flip.to, g.m)
  if (g.m === "wide") {
    return fwd
      ? { x: g.Rx, front: from[1], back: to[0], origin: `${-g.gap / 2}px 50%`, frontSide: "r", backSide: "l", L: from[0], R: to[1],
          frames: [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }] }
      : { x: g.Lx, front: from[0], back: to[1], origin: `${g.pw + g.gap / 2}px 50%`, frontSide: "l", backSide: "r", L: to[0], R: from[1],
          frames: [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }] }
  }
  // one page: the old page swings away over the new one, or the new one swings in
  const vert = g.m === "narrow"
  const rot = vert ? "rotateX" : "rotateY"
  const sign = vert ? 1 : -1
  const out = [
    { transform: `${rot}(0deg)`, opacity: 1 },
    { transform: `${rot}(${100 * sign}deg)`, opacity: 1, offset: 0.55 },
    { transform: `${rot}(${170 * sign}deg)`, opacity: 0 },
  ]
  const back = [
    { transform: `${rot}(${170 * sign}deg)`, opacity: 0 },
    { transform: `${rot}(${100 * sign}deg)`, opacity: 1, offset: 0.45 },
    { transform: `${rot}(0deg)`, opacity: 1 },
  ]
  return {
    x: g.Rx,
    vert,
    front: fwd ? from[0] : to[0],
    back: null,
    origin: vert ? `50% ${-g.gap / 2}px` : `${-g.gap / 2}px 50%`,
    R: fwd ? to[0] : from[0],
    frames: fwd ? out : back,
  }
}

function cornerLabels(v, mode) {
  const n = viewCount(mode)
  const ps = pagesOf(v, mode)
  const next = { hidden: v >= n - 1 }
  const prev = { hidden: v === 0 }
  if (!next.hidden) {
    const cur = PAGES[ps[ps.length - 1]].s
    const nxt = PAGES[pagesOf(v + 1, mode)[0]].s
    next.label = cur === nxt ? "next page →" : `next: ${SECTIONS[nxt].name} →`
    next.aria = next.label.replace(" →", "")
  }
  if (!prev.hidden) {
    const c0 = PAGES[ps[0]].s
    const pr = PAGES[pagesOf(v - 1, mode).slice(-1)[0]].s
    prev.label = c0 === pr ? "← back" : `← ${SECTIONS[pr].name}`
    prev.aria = c0 === pr ? "Previous page" : `Back to ${SECTIONS[pr].name}`
  }
  return { next, prev }
}

function PageSpread({ g, v, flip, openCount, hint, hintText, duration, onFlip, onFlipEnd, pgL, pgR }) {
  const mode = g.m
  const leafRef = useRef(null)
  const swipeX = useRef(null)
  const size = `${g.pw}x${g.ph}`
  const plan = flip && flipPlan(flip, g)

  // turn the leaf; the new view is committed when it lands
  useLayoutEffect(() => {
    if (!flip) return
    const lf = leafRef.current
    const anim = lf.animate(flipPlan(flip, g).frames, { duration, easing: EASE, fill: "forwards" })
    const shades = mode === "wide"
      ? [...lf.querySelectorAll(".shade")].map((s) =>
          s.animate([{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration, easing: "ease-in-out" }))
      : []
    anim.onfinish = onFlipEnd
    return () => {
      anim.onfinish = null
      anim.cancel()
      shades.forEach((s) => s.cancel())
    }
    // run once per flip; geometry changes mid-turn don't restart it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flip])

  // which page sits in each slot
  const ps = pagesOf(v, mode)
  let left = mode === "wide" ? ps[0] : null
  let right = mode === "wide" ? ps[1] : ps[0]
  if (plan) {
    if (mode === "wide") left = plan.L
    right = plan.R
  }
  const key = (i) => `${mode}:${i}:${openCount}`

  const moving = movingTabs(flip, mode)
  const { next, prev } = cornerLabels(v, mode)
  const edge = g.spreadW - (g.Rx + g.pw)

  return (
    <div
      className={"spread" + (flip ? " flipping" : "")}
      style={{ left: g.pl + "px", top: g.pt + "px", width: g.spreadW + "px", height: g.ph + "px" }}
      onPointerDown={(e) => { swipeX.current = e.clientX }}
      onPointerUp={(e) => {
        if (swipeX.current === null) return
        const dx = e.clientX - swipeX.current
        swipeX.current = null
        if (Math.abs(dx) > 50) onFlip(v + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="pg" id="pgL" ref={pgL} style={{ display: mode === "wide" ? "block" : "none", left: "0", width: g.pw + "px" }}>
        <PageBody key={key(left)} id="L" index={left} mode={mode} size={size} />
      </div>
      <div className="pg" id="pgR" ref={pgR} style={{ left: g.Rx + "px", width: g.pw + "px" }}>
        <PageBody key={key(right)} id="R" index={right} mode={mode} size={size} />
      </div>
      <Rings g={g} />

      <button className="corner pv" aria-label={prev.aria || "Previous page"} hidden={prev.hidden} style={{ left: (mode === "wide" ? 0 : g.Rx) + "px" }} onClick={() => onFlip(v - 1)}>
        <span className="lbl-c">{prev.label}</span>
      </button>
      <button className={"corner nx" + (hint ? " peek" : "")} aria-label={next.aria || "Next page"} hidden={next.hidden} style={{ right: edge + "px" }} onClick={() => onFlip(v + 1)}>
        <span className="lbl-c">{next.label}</span>
      </button>
      <div className={"hint" + (hint ? " show" : "")} role="status" style={{ right: edge + 12 + "px" }}>{hintText}</div>

      {plan && (
        <div
          key={`${flip.from}-${flip.to}`}
          ref={leafRef}
          className={"leaf" + (plan.vert ? " vert" : "")}
          style={{ left: plan.x + "px", width: g.pw + "px", transformOrigin: plan.origin }}
        >
          <div className="face front">
            <PageBody index={plan.front} mode={mode} size={size} still />
            <div className="shade" />
            {moving.map((i) => <TabCopy key={i} g={g} i={i} side={plan.frontSide} offsetX={plan.x} />)}
          </div>
          <div className="face back">
            <PageBody index={plan.back} mode={mode} size={size} still />
            <div className="shade" />
            {mode === "wide" && moving.map((i) => <TabCopy key={i} g={g} i={i} side={plan.backSide} offsetX={plan.backSide === "l" ? g.Lx : g.Rx} />)}
          </div>
        </div>
      )}
    </div>
  )
}

export default PageSpread
