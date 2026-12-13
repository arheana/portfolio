import { useLayoutEffect, useRef } from "react"
import { PAGES, SECTIONS } from "../../data/journal"
import ProjectPage from "./ProjectPage"
import { AboutPage, AwardsPage, ContactPage, SnapshotMorePage, SnapshotPage } from "./JournalPage"

const PAGE_TYPES = {
  project: ProjectPage,
  about: AboutPage,
  awards: AwardsPage,
  snapshot: SnapshotPage,
  "snapshot-more": SnapshotMorePage,
  contact: ContactPage,
}

function ChapterHeader({ index }) {
  const s = PAGES[index].s
  const list = PAGES.flatMap((p, j) => (p.s === s ? [j] : []))
  return (
    <div className="chap">
      <span>Chapter {s + 1} · {SECTIONS[s].title}</span>
      <i />
      <span className="pn">{list.indexOf(index) + 1}/{list.length}</span>
    </div>
  )
}

// --- fit: shrink a page's content so it fits without scrolling (a scrolling page doesn't look
// scrollable). Never below 72% on desktop; phones and tablets may go a little smaller. ---

function neededHeight(el) {
  const r = el.getBoundingClientRect()
  const sc = r.height / (el.clientHeight || 1) || 1
  let b = 0
  for (const c of el.children) {
    const cr = c.getBoundingClientRect()
    if (cr.height) b = Math.max(b, (cr.bottom - r.top) / sc)
  }
  const pb = parseFloat(getComputedStyle(el).paddingBottom) || 0
  return b + pb - el.scrollTop
}

function fitPage(el, mode) {
  shrinkToFit(el, mode)
  // a few px over is only the bottom padding: don't let that make the page scroll
  el.classList.toggle("fitted", el.scrollHeight <= el.clientHeight + 12)
}

function shrinkToFit(el, mode) {
  el.style.setProperty("--z", 1)
  const sn = el.querySelector(".sn")
  // phones/tablets: artwork gives up room before its text does, except a project cover, which
  // keeps the desktop cover-to-page ratio (the whole page scales down instead)
  const art = sn || (mode === "narrow" ? el.querySelector(".art2:not(.pj .art2)") : null)
  if (art) {
    art.style.width = ""
    art.style.margin = ""
  }
  const ch = el.clientHeight
  if (!ch) return
  // narrow the prints / artwork (keeping their shape) instead of zooming the text
  if (art) {
    const ov = neededHeight(el) - ch
    if (ov > 1) {
      const h = art.offsetHeight
      art.style.width = Math.max(sn ? 55 : 45, (100 * (h - ov - 4)) / h) + "%"
      art.style.marginLeft = art.style.marginRight = "auto"
    }
    if (sn) return
  }
  for (let k = 0; k < 4; k++) {
    const sh = neededHeight(el)
    if (sh <= ch + 1) break
    const z = Math.max(mode === "narrow" ? 0.6 : 0.72, (parseFloat(el.style.getPropertyValue("--z")) * ch) / sh - 0.005)
    el.style.setProperty("--z", z)
  }
}

// The scrolling inside of a page (or of one face of a turning page)
function PageBody({ index, mode, size, still, id }) {
  const ref = useRef(null)
  const page = index == null ? null : PAGES[index]

  useLayoutEffect(() => {
    const el = ref.current
    let q = 0
    const refit = () => {
      if (q) return
      q = requestAnimationFrame(() => {
        q = 0
        fitPage(el, mode)
      })
    }
    fitPage(el, mode)
    el.addEventListener("load", refit, true) // images arriving change the height
    document.fonts?.ready.then(refit)
    return () => {
      cancelAnimationFrame(q)
      q = -1 // ignore a late fonts.ready
      el.removeEventListener("load", refit, true)
    }
  }, [index, mode, size])

  const Content = page && PAGE_TYPES[page.type]
  return (
    <div className="in" id={id} ref={ref}>
      {page && (
        <>
          <ChapterHeader index={index} />
          <Content page={page} still={still} />
        </>
      )}
    </div>
  )
}

export default PageBody
