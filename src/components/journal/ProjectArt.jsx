import { ART } from "../../data/journal"

// stand-in for a screen's content: bars that scroll on hover
const REEL = ["rb", "rh", "rc", "rr", "rr", "rc", "rc", "rr", "rr", "rr", "rc", "rh"]

function Reel() {
  return (
    <div className="reel" aria-hidden="true">
      {REEL.map((c, i) => <i key={i} className={c} />)}
    </div>
  )
}

function Layer({ layer: L, color }) {
  const style = {
    left: L.l + "%",
    top: L.t + "%",
    width: L.w + "%",
    zIndex: L.z,
    "--d": L.d + "s",
    "--ex": L.ex || "0%",
    "--ey": L.ey || "35%",
    "--es": L.es || 0.96,
    "--hx": L.h[0],
    "--hy": L.h[1],
    "--hr": L.h[2],
    "--hs": L.h[3],
    transformOrigin: L.o,
  }

  let inner
  if (L.img) inner = <img className={L.card ? "card" : undefined} src={`/assets/${L.img}`} alt={L.alt || ""} style={L.r ? { transform: `rotate(${L.r}deg)` } : undefined} />
  else if (L.txt) inner = <span className={"ph-txt " + (L.v || "")}>{L.txt}</span>
  else if (L.ph === "shape") inner = <div className={`ph-shape ${L.v}`} style={{ aspectRatio: L.ar }} />
  else if (L.ph === "blob") inner = <div className="ph-blob" style={{ "--c": color }} />
  else if (L.ph === "phone") inner = (
    <div className={"ph-phone" + (L.src ? " real" : "") + (L.full ? " full" : "") + (L.lite ? " lite" : "")} style={L.r ? { transform: `rotate(${L.r}deg)` } : undefined}>
      {L.src ? <img src={`/assets/${L.src}`} alt={L.alt || ""} /> : <Reel />}
    </div>
  )
  else if (L.ph === "lap") inner = <div className="ph-lap"><Reel /></div>
  else inner = <div className="ph-sc" />

  return <div className="ly" style={style}>{inner}</div>
}

// The project artwork. Its layers sit in their designed places from the start (no fly-in, so a page
// looks the same while it turns and once it has landed) and spread out on hover.
function ProjectArt({ artKey, skills, color, still }) {
  const a = ART[artKey]

  // the "Read the story" bubble follows the cursor
  function onMouseMove(e) {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const s = r.width / el.offsetWidth || 1
    el.style.setProperty("--mx", (e.clientX - r.left) / s + "px")
    el.style.setProperty("--my", (e.clientY - r.top) / s + "px")
  }

  const cls = ["art2", a.bleed && "bleed", a.bleed && `b-${a.bleed}`, a.top && "ctop", "shown", still && "still"]

  return (
    <div className={cls.filter(Boolean).join(" ")} style={{ "--ar": a.ar }} onMouseMove={onMouseMove}>
      {a.layers.map((L, i) => <Layer key={i} layer={L} color={color} />)}
      {skills.map((s, i) => <span key={i} className={`stk k${i}`}>{s}</span>)}
      <span className="cur" aria-hidden="true">Read the story ↗</span>
    </div>
  )
}

export default ProjectArt
