import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react"
import { Navigate, useMatch, useNavigate } from "react-router-dom"
import "../../journal.css"
import { CASES, PAGES } from "../../data/journal"
import { CLOSED_TABS, flipLayer, flipMap, flipStart, geometry, modeFor, movingTabs, pagesOf, sectionOf, tabPos, TAB_COUNT, viewCount, viewOfPage, viewOfSection } from "./geometry"
import { JournalContext } from "./JournalContext"
import CaseStudyPage from "./CaseStudyPage"
import Cover, { TuckedCards } from "./Cover"
import PageSpread from "./PageSpread"
import Rings from "./Rings"
import Tabs, { RideTabs } from "./Tabs"

const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches
const FLIP_MS = REDUCE ? 1 : 900
const CASE_MS = REDUCE ? 0 : 700
// opening / closing the cover (the whole book glides and grows to its open size meanwhile)
const TURN_MS = { wide: 1150, narrow: 1250 }
const TURN_EASE = "cubic-bezier(.55,.05,.25,1)"
// closing is slower and softer, so the cover settles down instead of slamming shut
const SHUT_MS = { wide: 1400, narrow: 1450 }
const SHUT_EASE = "cubic-bezier(.4,0,.15,1)"
// before it swings shut, the page furniture fades and the inside of the cover fades over the left page
const SHUT_FADE = 200
const HINT_KEY = "rj-hint"

// --- journal state: window size → layout mode, current view, open/closed, page turn ---

// Landing straight on /work/:key (a shared link, a refresh) starts the journal already open
// at that project's page, so closing the case returns to it instead of the closed cover.
function initState(caseKey) {
  const W = document.documentElement.clientWidth
  const mode = modeFor(W)
  const page = caseKey ? PAGES.findIndex((p) => p.key === caseKey) : -1
  const open = page >= 0
  return { W, H: Math.max(window.innerHeight, 620), mode, v: open ? viewOfPage(page, mode) : 0, open, flip: null, tabsAnim: false, openCount: open ? 1 : 0, turning: null }
}

function reducer(s, a) {
  switch (a.type) {
    case "resize": {
      if (a.W === s.W && a.H === s.H) return s
      const mode = modeFor(a.W)
      if (mode === s.mode) return { ...s, W: a.W, H: a.H }
      // keep the same first page on screen when switching layouts
      const first = pagesOf(s.flip ? s.flip.to : s.v, s.mode)[0]
      return { ...s, W: a.W, H: a.H, mode, v: viewOfPage(first, mode), flip: null, tabsAnim: false }
    }
    case "open":
      return { ...s, open: true, v: a.v, openCount: s.openCount + 1, turning: REDUCE ? null : "opening" }
    case "closeStart":
      return REDUCE ? { ...s, open: false } : { ...s, turning: "closing" }
    case "close":
      return { ...s, open: false }
    case "turnEnd":
      return { ...s, turning: null }
    case "flip": {
      const flip = { from: s.v, to: a.v }
      // one-page layouts move to the new view (and slide the tabs) right away
      return s.mode === "wide" ? { ...s, flip } : { ...s, flip, v: a.v, tabsAnim: true }
    }
    case "flipEnd":
      return s.flip ? { ...s, flip: null, v: s.flip.to, tabsAnim: false } : s
    case "show":
      return { ...s, v: a.v }
    default:
      return s
  }
}

// The cards tucked in the closed journal slide down into the pocket as it opens, and back up out
// of it (from behind the cover's top edge) as it shuts. Each card is clipped at the book's top
// edge, so only the part above the pocket shows.
function tuckAnims(book, opening, ms) {
  return [...book.querySelectorAll(".tuck")].map((el, k) => {
    const r = getComputedStyle(el).getPropertyValue("--r").trim() || "0deg"
    const top = el.offsetTop // negative: the card rises above the book
    const h = el.offsetHeight
    // far enough down that the paperclip and paper scraps poking out above the card are tucked in too
    const d = -top + 0.45 * h
    const out = { transform: `translateY(${d}px) rotate(${r})`, clipPath: `inset(-40% -40% ${h + top + d}px -40%)`, opacity: 1 }
    const rest = { transform: `rotate(${r})`, clipPath: `inset(-40% -40% ${top + h}px -40%)`, opacity: 1 }
    if (opening) {
      return el.animate([rest, out], { duration: 520, delay: k * 50, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" })
    }
    return el.animate([out, rest], { duration: ms * 0.5, delay: ms * 0.55 + k * 110, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" })
  })
}

// The strap that closes the book unfastens with the cover: it slides out from under the book's
// edge (the right edge on desktop, the bottom edge on phone/tablet) while the cover swings open,
// and tucks back under it in the first half of the swing shut.
function claspAnims(book, opening, mode, timing) {
  const el = book.querySelector(".clasp")
  if (!el) return []
  const hid = mode === "wide"
    ? { translate: "-70% 0", clipPath: "inset(0 0 0 70%)" }
    : { translate: "0 -100%", clipPath: "inset(100% 0 0 0)" }
  const out = { translate: "0 0", clipPath: "inset(0 0 0 0)" }
  const frames = opening
    ? [{ ...hid, opacity: 1 }, { ...hid, opacity: 1, offset: 0.3 }, { ...out, opacity: 1 }]
    : [{ ...out, opacity: 1 }, { ...hid, opacity: 1, offset: 0.5 }, { ...hid, opacity: 0 }]
  return [el.animate(frames, timing)]
}

// Desktop bookmarks that stay on the right glide from where they sat on the closed book to the
// open page edge (or back); "contact", which the closed book doesn't show, fades in or out.
function tabAnims(book, from, to, sec, timing) {
  if (to.m !== "wide") return []
  const { sx, sy, ox } = flipMap(from, to)
  const anims = []
  for (let i = sec + 1; i < TAB_COUNT; i++) {
    const el = book.querySelector(".tabs .tab.t" + i)
    if (!el) continue
    if (i >= CLOSED_TABS) {
      if (to.open) anims.push(el.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], timing))
      continue
    }
    const a = tabPos(from, i, "r")
    const b = tabPos(to, i, "r")
    const aw = a.w / sx
    const ah = a.len / sy
    const dx = a.left / sx + ox + aw / 2 - (b.left + b.w / 2)
    const dy = a.top / sy + ah / 2 - (b.top + b.len / 2)
    anims.push(el.animate([{ translate: `${dx}px ${dy}px`, scale: `${aw / b.w} ${ah / b.len}` }, { translate: "0px 0px", scale: "1 1" }], timing))
  }
  return anims
}

// --- case study clip: the page grows out of / shrinks into an element ---

const FULL = { t: 0, r: 0, b: 0, l: 0 }

function rectIn(frame, el) {
  const f = frame.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  return { t: r.top - f.top, r: f.right - r.right, b: f.bottom - r.bottom, l: r.left - f.left }
}

function setClip(el, v) {
  for (const k of ["t", "r", "b", "l"]) el.style.setProperty("--" + k, Math.max(0, v[k]) + "px")
}

function claspStyle(g) {
  // hangs from under the tabs, which run 12px past the binder's edge
  // narrow: tucked under the book's bottom edge, so it comes out from behind the cover
  // and long enough that its button clears the open chapter's tab, which hangs in front of it
  if (g.m === "narrow") return { left: g.w / 2 - 42 + "px", top: g.h - 26 + "px", height: 26 + (g.tabShow || 0) + 84 + "px" }
  return { "--ch": g.ch + "px", left: g.w - 14 + "px", top: Math.round(g.h * 0.5) + "px" }
}

// A ring-binder journal. Closed cover → pick a chapter tab → the book opens.
// Pages turn with corner clicks, arrow keys or swipe; a project opens its case study at /work/:key.
function Journal() {
  const routeKey = useMatch("/work/:caseKey")?.params.caseKey
  const caseKey = routeKey && CASES[routeKey] ? routeKey : null
  const [st, dispatch] = useReducer(reducer, caseKey, initState)
  const { mode, v, open, flip, turning } = st
  // tab lengths are measured in the web font: lay out again once it has loaded
  const [, setFontsReady] = useState(false)
  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true))
  }, [])
  const g = geometry(st.W, st.H, mode, open)
  const navigate = useNavigate()

  const frameRef = useRef(null)
  const bookRef = useRef(null)
  const hingeRef = useRef(null)
  const caseRef = useRef(null)
  const pgL = useRef(null)
  const pgR = useRef(null)
  const latest = useRef(st)
  const onKey = useRef(null)

  // the site fills the window: re-measure on resize
  useLayoutEffect(() => {
    const el = frameRef.current
    const measure = () => dispatch({ type: "resize", W: el.clientWidth, H: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    latest.current = st
  })

  // --- opening / closing: the cover swings on its hinge while the book glides from where it sat
  // closed to where it sits open (FLIP: laid out at the new size, transformed back to the old one,
  // then let go). Desktop: the cover swings left about the spine and the book drifts right so the
  // spread ends up centred. Phone/tablet: the cover lifts over the rings and goes round the back. ---

  const turnAnims = useRef([])
  const prevOpen = useRef(open)

  useLayoutEffect(() => {
    if (prevOpen.current === open) return
    prevOpen.current = open
    turnAnims.current.forEach((a) => a.cancel())
    turnAnims.current = []
    if (REDUCE) return
    const book = bookRef.current
    const hinge = hingeRef.current
    const from = geometry(st.W, st.H, mode, !open)
    const to = g
    const ms = open ? TURN_MS[mode] : SHUT_MS[mode]
    const timing = { duration: ms, easing: open ? TURN_EASE : SHUT_EASE }
    // the hinge stays put on screen: the spine (wide) or the middle of the top edge (narrow)
    const glide = [{ transform: flipStart(from, to) }, { transform: "none" }]
    const swing = mode === "wide"
      ? [{ transform: "perspective(2400px) rotateY(0deg)" }, { transform: "perspective(2400px) rotateY(-180deg)" }]
      : [
          // up toward the viewer and over the rings, then round behind the book
          { transform: "perspective(1800px) rotateX(0deg)", zIndex: 7 },
          { transform: "perspective(1800px) rotateX(180deg)", zIndex: 7, offset: 0.5 },
          { transform: "perspective(1800px) rotateX(180deg)", zIndex: -1, offset: 0.5 },
          { transform: "perspective(1800px) rotateX(360deg)", zIndex: -1 },
        ]
    // FLIP both ways: the book is already laid out in its new state, transformed back to the old one
    const a1 = book.animate(glide, timing)
    const a2 = hinge.animate(open ? swing : [...swing].reverse(), { ...timing, fill: "forwards" })
    turnAnims.current = [a1, a2, ...claspAnims(book, open, mode, timing), ...tuckAnims(book, open, ms), ...tabAnims(book, from, to, sectionOf(v, mode), timing)]
    a2.onfinish = () => {
      if (!open) a2.cancel()
      dispatch({ type: "turnEnd" })
    }
    // the geometry is read once per turn; a resize mid-turn just lands in the new layout
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // --- first-visit hint on the folded corner ---

  const [hint, setHint] = useState({ show: false, text: "" })
  const hintShown = useRef(false)
  const hintTimer = useRef(0)

  function dismissHint() {
    if (!hintShown.current) return
    hintShown.current = false
    setHint((h) => ({ ...h, show: false }))
    clearTimeout(hintTimer.current)
    try {
      localStorage.setItem(HINT_KEY, "1")
    } catch {
      // storage blocked: the hint just shows again next time
    }
  }

  function openBook(view) {
    dispatch({ type: "open", v: view })
    let seen = false
    try {
      seen = localStorage.getItem(HINT_KEY) === "1"
    } catch {
      // storage blocked
    }
    if (seen || REDUCE) return
    setTimeout(() => {
      const s = latest.current
      if (!s.open || s.flip) return
      hintShown.current = true
      setHint({ show: true, text: s.mode === "narrow" ? "Swipe, or tap the folded corner to turn the page" : "Tap or drag the folded corner to turn the page" })
      hintTimer.current = setTimeout(dismissHint, 5200)
    }, TURN_MS[latest.current.mode] + 300)
  }

  function closeBook() {
    if (turning) return
    dispatch({ type: "closeStart" })
    if (!REDUCE) setTimeout(() => dispatch({ type: "close" }), SHUT_FADE)
  }

  function flipTo(nv) {
    if (flip || turning || nv === v || nv < 0 || nv >= viewCount(mode)) return
    dismissHint()
    dispatch({ type: "flip", v: nv })
  }

  function goSection(n) {
    if (turning) return
    const view = viewOfSection(n, mode)
    if (!open) openBook(view)
    else flipTo(view)
  }

  // --- case study, driven by the /work/:key route ---

  const [shown, setShown] = useState(() => (caseKey ? { key: caseKey, phase: "open" } : null))
  const [prevCaseKey, setPrevCaseKey] = useState(caseKey)
  const origin = useRef(null) // element the case grows out of
  const fromJournal = useRef(false) // opened by a click here, so "back" can pop history

  if (caseKey !== prevCaseKey) {
    setPrevCaseKey(caseKey)
    if (caseKey) {
      setShown({ key: caseKey, phase: shown && shown.phase !== "closing" ? "switch" : "opening" })
    } else if (shown) {
      // turn to the project's page so the case can shrink back into its artwork
      setShown({ key: shown.key, phase: "closing" })
      const cv = viewOfPage(PAGES.findIndex((p) => p.key === shown.key), mode)
      if (cv !== v) dispatch({ type: "show", v: cv })
    }
  }

  useLayoutEffect(() => {
    const el = caseRef.current
    if (!shown) return
    if (shown.phase === "opening") {
      // the white sheet grows out of the artwork first; its content fades in as it lands
      el.style.transition = "none"
      el.classList.add("out")
      setClip(el, origin.current ? rectIn(frameRef.current, origin.current) : FULL)
      el.scrollTop = 0
      void el.offsetWidth
      el.style.transition = ""
      el.classList.remove("out")
      setClip(el, FULL)
      const t = setTimeout(() => el.querySelector(".cbar button")?.focus({ preventScroll: true }), CASE_MS)
      return () => clearTimeout(t)
    }
    if (shown.phase === "switch") {
      el.classList.remove("out")
      el.scrollTop = 0
    }
    if (shown.phase === "closing") {
      origin.current = null
      fromJournal.current = false
      const pi = PAGES.findIndex((p) => p.key === shown.key)
      const page = mode === "wide" && pi % 2 === 0 ? pgL.current : pgR.current
      // the content fades out quickly, then the sheet shrinks back into the artwork
      el.classList.add("out")
      setClip(el, rectIn(frameRef.current, page.querySelector(".art2") || page))
      const t = setTimeout(() => setShown(null), CASE_MS)
      return () => clearTimeout(t)
    }
    // runs per case transition only; a resize mid-animation shouldn't replay it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown])

  function openCase(key, fromEl) {
    if (flip) return
    origin.current = fromEl
    fromJournal.current = true
    navigate(`/work/${key}`)
  }

  function closeCase() {
    if (fromJournal.current) navigate(-1)
    else navigate("/", { replace: true })
  }

  function nextCase(key) {
    navigate(`/work/${key}`, { replace: true })
  }

  // --- keyboard: arrows turn pages, Escape closes the case study or the book ---

  useLayoutEffect(() => {
    onKey.current = (e) => {
      if (shown) {
        if (e.key === "Escape") closeCase()
        return
      }
      if (!open) return
      if (e.key === "ArrowRight") flipTo(v + 1)
      if (e.key === "ArrowLeft") flipTo(v - 1)
      if (e.key === "Escape") closeBook()
    }
  })

  useEffect(() => {
    const handle = (e) => onKey.current(e)
    document.addEventListener("keydown", handle)
    return () => document.removeEventListener("keydown", handle)
  }, [])

  const sec = sectionOf(v, mode)
  // while the cover swings, the bookmarks up to the open chapter ride on it: on desktop they cross
  // to the left with it, on phone/tablet they go over the top and round to the back
  const closedG = open ? geometry(st.W, st.H, mode, false) : g
  const openG = open ? g : geometry(st.W, st.H, mode, true)
  const riding = turning ? [...Array(sec + 1).keys()] : []
  const shut = turning === "opening" || (turning === "closing" && !open)
  const rideFront = riding.filter((i) => mode !== "wide" || i < CLOSED_TABS)
  const front = <RideTabs G={closedG} tabs={rideFront} side="r" transform={flipLayer(closedG, g, g.coverX, 0)} />
  const back = mode === "wide" ? <RideTabs G={openG} tabs={riding} side="l" transform={flipLayer(openG, g)} /> : null
  const tabSide = (i) => (!open || mode !== "wide" ? "r" : i <= sec ? "l" : "r")

  return (
    <JournalContext.Provider value={{ artLive: open && !flip, openCase }}>
      {routeKey && !caseKey && <Navigate to="/" replace />}
      <div className="rj">
        <div ref={frameRef} className={"frame" + (open ? " is-open" : "")} data-mode={mode}>
          <div className="stage">
            <div
              ref={bookRef}
              className={"book" + (open ? " is-open-book" : "") + (turning ? " turn turn-" + turning : "")}
              style={{ "--pb": g.pb + "px", "--k": (g.pw / 649).toFixed(3), "--gh": Math.max(2, g.gap / 2 - 2) + "px", left: g.bx + "px", top: g.by + "px", width: g.w + "px", height: g.h + "px" }}
            >
              <div className="binder" />
              <TuckedCards g={g} />
              <PageSpread
                g={g}
                v={v}
                flip={flip}
                openCount={st.openCount}
                hint={hint.show}
                hintText={hint.text}
                duration={FLIP_MS}
                onFlip={flipTo}
                onFlipEnd={() => dispatch({ type: "flipEnd" })}
                pgL={pgL}
                pgR={pgR}
              />
              <button className={"clasp " + (mode === "narrow" ? "ph" : "side")} style={claspStyle(g)} aria-label="Close journal" title="Close journal" onClick={closeBook}>
                <span className="band" />
                <span className="knob" aria-hidden="true">✕</span>
                <em>close</em>
              </button>
              <Tabs
                g={g}
                side={tabSide}
                active={open ? sec : -1}
                pulse={!open}
                hidden={turning && (mode === "wide" || shut) ? riding : movingTabs(flip, mode)}
                animate={st.tabsAnim}
                onPick={goSection}
              />
              <Cover g={g} hingeRef={hingeRef} state={turning ? "turning" : open ? "open" : "closed"} leftPage={mode === "wide" ? pagesOf(v, mode)[0] : null} front={front} back={back} onOpen={() => !open && !turning && openBook(0)} />
              {turning && mode === "narrow" && (
                // the rings stay with the book while the cover swings over them
                <div className="turn-rings" style={{ left: g.pl + "px", top: g.pt + "px", width: g.spreadW + "px", height: g.ph + "px" }}>
                  <Rings g={g} />
                </div>
              )}
            </div>
          </div>
          <CaseStudyPage ref={caseRef} caseKey={shown?.key} onBack={closeCase} onNext={nextCase} />
        </div>
      </div>
    </JournalContext.Provider>
  )
}

export default Journal
