import { useId } from "react"

// Wire rings through punched holes; each hole's outer lip is drawn over the wire so it looks
// like it goes through. Phone/tablet: the wire comes over the top edge into one hole.
// Desktop: the wire bridges the gutter from a hole on the left page to one on the right.
const WIRE = {
  top: { box: "0 0 14 40", w: 17.5, holes: [[7, 32, 0]], d: "M5.5 3C4 13 4.5 23 7 31" },
  across: { box: "0 0 128 24", w: 128, holes: [[12, 12, 1], [116, 12, 2]], d: "M12 12C44 10 84 10 116 12" },
}
const SIZE = { top: { r: 5, sw: 4.4 }, across: { r: 12, sw: 14 } }

function lip(x, y, side, R) {
  if (side === 0) return `M${x - R} ${y}a${R} ${R} 0 0 0 ${2 * R} 0z`
  if (side === 1) return `M${x} ${y - R}a${R} ${R} 0 0 0 0 ${2 * R}z`
  return `M${x} ${y - R}a${R} ${R} 0 0 1 0 ${2 * R}z`
}

function WireRing({ across, width }) {
  const id = useId()
  const kind = across ? "across" : "top"
  const w = WIRE[kind]
  const { r: R, sw } = SIZE[kind]
  return (
    <svg className={"ring-w" + (across ? " across" : "")} viewBox={w.box} width={width || w.w} aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="objectBoundingBox" x1="0" y1="0" x2={across ? 0 : 1} y2={across ? 1 : 0}>
          <stop offset="0" stopColor="#8E8E8E" />
          <stop offset=".45" stopColor="#ECECEC" />
          <stop offset="1" stopColor="#A9A9A9" />
        </linearGradient>
      </defs>
      {w.holes.map(([x, y]) => <circle key={x} cx={x} cy={y} r={R} fill="#141414" />)}
      <path d={w.d} fill="none" stroke={`url(#${id})`} strokeWidth={sw} strokeLinecap="round" />
      {w.holes.map(([x, y, side]) => <path key={x} d={lip(x, y, side, R)} fill="#141414" />)}
    </svg>
  )
}

// Binder rings: three pairs, hanging over the top (vertical) or across the middle gutter.
export function RingPairs({ vertical, width }) {
  return [0, 1, 2].map((i) => (
    <div key={i} className={"pair" + (vertical ? " v" : "")}>
      <WireRing across={!vertical} width={width} />
      <WireRing across={!vertical} width={width} />
    </div>
  ))
}

// desktop ring width: about 6.7% of the open book, as in the reference drawing
const ringW = (g) => Math.round(g.w * 0.067)

function ringsStyle(g) {
  if (g.m === "wide") {
    const rw = ringW(g)
    return { left: g.pw + g.gap / 2 - rw / 2 + "px", width: rw + "px", top: "17%", bottom: "19%", flexDirection: "column", justifyContent: "space-between", "--pg": rw * 0.17 + "px" }
  }
  return { left: "14%", right: "14%", top: "-12px", height: "50px", flexDirection: "row", justifyContent: "space-between" }
}

// rings of the open book: down the middle (wide) or across the top (narrow)
function Rings({ g }) {
  return (
    <div className="rings" aria-hidden="true" style={ringsStyle(g)}>
      <RingPairs vertical={g.m === "narrow"} width={g.m === "wide" ? ringW(g) : undefined} />
    </div>
  )
}

export default Rings
