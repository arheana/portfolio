// Book sizing and placement for the two layouts, computed from the window size
// (not CSS media queries):
//   wide   ≥ 1000px  two-page spread, rings in the middle, tabs on both sides
//   narrow < 1000px  one page (tablet and phone), rings across the top, tabs peeking out at the bottom

import { PAGES, SECTIONS } from "../../data/journal"

export const TAB_COUNT = 5

// phone/tablet, open: how much of a tab shows below the paper (phones: room for a two-line label)
// and is tucked under it; the felt strip leaves FELT_UNDER of felt below the other chapters' tabs
const TAB_SHOW = { tablet: 28, phone: 40 }
// hidden: 10px under the paper and 10px under its page edges (the open chapter's tab: 20px under the binder)
const TAB_TUCK = 20
const FELT_UNDER = 24

export function modeFor(width) {
  if (width >= 1000) return "wide"
  return "narrow"
}

// --- pages ↔ views (a view is what's on screen: two pages when wide, one otherwise) ---

// an odd page count leaves the last spread's right page blank
export function pagesOf(v, mode) {
  return mode === "wide" ? [2 * v, 2 * v + 1].filter((i) => i < PAGES.length) : [v]
}

export function viewCount(mode) {
  return mode === "wide" ? Math.ceil(PAGES.length / 2) : PAGES.length
}

export function sectionOf(v, mode) {
  const ps = pagesOf(v, mode)
  return PAGES[ps[ps.length - 1]].s
}

export function viewOfPage(i, mode) {
  return mode === "wide" ? Math.floor(i / 2) : i
}

export function viewOfSection(n, mode) {
  return viewOfPage(PAGES.findIndex((p) => p.s === n), mode)
}

// --- book geometry ---

export function geometry(W, H, mode, open) {
  const g = { m: mode, open, pad: 12, tabW: 34 }
  g.heroTop = mode === "narrow" ? 8 : Math.max(28, H * 0.06)
  // narrow: a first guess, sized to the cover below
  g.cardW = mode === "narrow" ? Math.min(W < 640 ? 118 : 150, W * 0.31) : 170
  g.cardH = g.cardW
  // how far the tucked cards reach above the cover: the photo stands 0.8 card above it and its paper
  // clip another ~0.15 on top. On a phone/tablet the book starts near the top of the screen, so leave
  // room for all of it (the cards would otherwise run off the top); wide mode has heroTop to spare.
  let closedTop = g.heroTop + g.cardH * (mode === "narrow" ? 0.98 : 0.62) + 12

  if (mode === "wide") {
    // pages meet at a narrow gutter; the felt shows as a thin band top and bottom and a wider
    // one on the outside, where two page edges peek out
    g.gap = 12
    g.pl = g.pr = 28
    g.pt = g.pb = 11
    const vm = Math.max(28, H * 0.05)
    g.pw = Math.max(230, Math.min((W - 2 * g.tabW - 172 - g.gap) / 2, ((open ? H - 2 * vm - 40 : H - closedTop - vm) - g.pt - g.pb) / 1.42, 560))
    g.ph = g.pw * 1.42
    g.w = 2 * g.pw + g.gap + g.pl + g.pr
    g.h = g.ph + g.pt + g.pb
    g.Lx = 0
    g.Rx = g.pw + g.gap
    g.coverX = g.pl + g.pw + g.gap / 2
    g.coverW = g.w - g.coverX
  } else {
    g.gap = 0
    g.tabW = 0
    g.pl = 10
    g.pr = 14
    g.pt = 0
    // felt strip under the paper: the tabs show about as deep as the desktop ones stick out
    // open: a wider felt strip, so the other chapters' tabs end inside it and only the open
    // chapter's tab reaches past the binder's edge (like the paper journal)
    g.tabShow = W < 640 ? TAB_SHOW.phone : TAB_SHOW.tablet
    g.pb = open ? g.tabShow + FELT_UNDER : 30
    // the tucked cards span the cover's width as on desktop (the overlapping row is ~2.8 cards wide), but
    // bigger cards stand higher and so shorten the book, which narrows a tablet's cover: settle the two
    for (let i = 0; i < 4; i++) {
      // open: room underneath for the turned dividers' tabs, which hang below the binder
      g.ph = Math.max(open ? H - 24 - g.pb - g.tabShow - 100 : H - closedTop - g.pb - 22, 300)
      // full width on a phone; on a tablet keep a notepad shape instead of stretching
      g.pw = Math.min(W - 24 - g.pl - g.pr, Math.max(320, g.ph * 0.78), 640)
      g.w = g.pw + g.pl + g.pr
      g.cardW = g.cardH = Math.round(g.w * 0.34)
      closedTop = g.heroTop + g.cardH * 0.98 + 12
    }
    g.h = g.ph + g.pt + g.pb
    g.Rx = 0
    g.coverX = 0
    g.coverW = g.w
  }

  if (mode === "wide") {
    // tabs keep the size they have on the closed cover; ch = height of the side strap
    g.stack = closedStack(open ? geometry(W, H, mode, false) : g)
    g.ch = Math.round(Math.max(52, Math.min(86, g.h * 0.12)))
  }
  if (open && mode === "wide") {
    // centre the book together with what sticks out: tabs on the left, the strap on the right
    const left = g.stack.W
    const right = g.ch * 1.6 - 14
    g.bx = (W - (left + g.w + right)) / 2 + left
    g.by = Math.max(10, (H - g.h - 40) / 2)
  } else if (open) {
    g.bx = (W - g.w) / 2
    g.by = mode === "narrow" ? 24 : Math.max(10, (H - g.h - 40) / 2)
  } else {
    g.bx = W / 2 - g.coverW / 2 - g.coverX
    g.by = closedTop
  }
  g.spreadW = mode === "wide" ? 2 * g.pw + g.gap : g.pw
  if (mode === "narrow") g.ntabs = narrowTabs(g, W < 640)
  return g
}

// --- tabs ---

// Closed desktop book (follows the reference drawing of a 640px-wide cover): a back cover,
// a few page edges, and four chapter tabs that zigzag in and out, each on its own layer.
// Each tab hangs from its own page; page k's edge is where the next-deeper tab starts, so a
// tab is tucked under the page in front of it and lies over the one behind.
const STAGGER = [0, 20, 8, 30]
const EDGES = [...STAGGER].sort((a, b) => a - b)
export const CLOSED_TABS = STAGGER.length
export const SHEET_EDGES = EDGES.slice(1)

// Width of a tab label in the tab font. Cached once the web font has loaded
// (the journal re-renders when fonts are ready).
const labelWidths = new Map()
let measureCtx = null

function labelWidth(text, fs) {
  const font = `400 ${fs}px Newsreader`
  const key = font + "|" + text
  if (labelWidths.has(key)) return labelWidths.get(key)
  measureCtx ||= document.createElement("canvas").getContext("2d")
  measureCtx.font = `${font}, serif`
  const w = measureCtx.measureText(text).width
  if (document.fonts.check(font)) labelWidths.set(key, w)
  return w
}

// Sizes for the desktop tabs, from the closed book so they look the same open or closed.
// Each tab hugs its label: the label plus a margin at both ends past the slanted corners.
export function closedStack(g) {
  const s = g.coverW / 640
  const fs = Math.round(Math.max(11, Math.min(16, 0.0215 * g.h)))
  const pad = 22 + fs * 0.9
  const lens = SECTIONS.map((x) => labelWidth(x.name, fs) + 2 * pad)
  return { s, fs, lens, W: Math.max(26, 40 * s), hidden: 14, top0: 0.063 * g.h, overlap: 18 }
}

// tops for tabs laid end to end, each overlapping the one before
function stackTops(lens, start, overlap) {
  let t = start
  return lens.map((len) => {
    const top = t
    t += len - overlap
    return top
  })
}

const tabZ = (i) => {
  const d = EDGES.indexOf(STAGGER[i])
  return 11 - 2 * (d < 0 ? EDGES.length : d)
}

// how much of each end of tab i is hidden under a neighbour lying over it (on the same
// side of the book), so its label can be centred in the part that shows
function covered(i, overlap, n, same = () => true) {
  const over = (j) => j >= 0 && j < n && same(j) && tabZ(j) > tabZ(i)
  // the neighbour's own slanted corner (about 24px) leaves the overlap mostly showing
  const hid = Math.max(0, overlap - 24)
  return { cTop: over(i - 1) ? hid : 0, cBot: over(i + 1) ? hid : 0 }
}

export function tabPos(g, i, side, sideOf) {
  if (g.m === "wide") {
    const c = g.stack
    const z = tabZ(i)
    const len = c.lens[i]
    if (!g.open) {
      // keep the last tab clear of the bottom corner, overlapping more if needed
      const lens = c.lens.slice(0, CLOSED_TABS)
      const sum = lens.reduce((a, b) => a + b, 0)
      const overlap = Math.max(c.overlap, (sum - (g.h - 2 * c.top0)) / (CLOSED_TABS - 1))
      const top = stackTops(lens, c.top0, overlap)[i]
      return { left: g.w + STAGGER[i] * c.s - c.hidden, top, w: c.hidden + c.W, inset: c.hidden, len, z, fs: c.fs, ...covered(i, overlap, CLOSED_TABS) }
    }
    // open: one run of tabs down the page edges, starting just below the paper's top and
    // never past its bottom (overlapping a little more if needed to fit)
    const m = 0.03 * g.ph
    const sum = c.lens.reduce((a, b) => a + b, 0)
    const overlap = Math.max(c.overlap / 2, (sum - (g.ph - 2 * m)) / (TAB_COUNT - 1))
    const top = stackTops(c.lens, g.pt + m, overlap)[i]
    // the tab runs out from under the page, across the felt, a little past the binder's edge
    const out = Math.max(8, c.W - 14)
    // the label is centred in what shows: from just past the page edges (the paper's edge is
    // 8px in, its edge layers stick out another 14px) to the tab's end
    const lab = 8 + 14
    const cv = covered(i, overlap, TAB_COUNT, (j) => !sideOf || sideOf(j) === side)
    // the left tabs are turned upside down, so their top and bottom swap
    const ends = side === "l" ? { cTop: cv.cBot, cBot: cv.cTop } : cv
    if (side === "l") return { left: -out, top, w: g.pl + 8 + out, inset: g.pl + 8, lab, len, z, fs: c.fs, ...ends }
    return { left: g.w - g.pr - 8, top, w: g.pr + 8 + out, inset: g.pr + 8, lab, len, z, fs: c.fs, ...ends }
  }
  // narrow: tabs hang under the paper, shaped like the desktop ones; neighbours overlap by the
  // length of a slant, layered the same way as on desktop
  const t = g.ntabs
  let x = t.x0
  for (let k = 0; k < i; k++) x += t.lens[k] - t.sl
  const tp = g.pt + g.ph - 10
  // like the desktop tabs, they run out across the felt and a little past the binder's edge
  // (the open chapter's tab is moved down below the binder in CSS)
  // open: each shows TAB_SHOW below the paper, ending inside the felt (the open chapter's tab is
  // moved down by the felt's width in CSS, so it shows the same below the binder)
  // closed: they run across the felt and a little past the cover's edge
  const h = g.open ? TAB_TUCK + g.tabShow : g.h + 12 - tp
  return { left: x, top: tp, w: t.lens[i], h, z: tabZ(i), sl: t.sl, fs: t.fs }
}

// Narrow tabs hug their labels like the desktop ones (label + room past both slants), in one
// row across the bottom of the paper. Too long for the row (phones): equal widths, two-line labels.
function narrowTabs(g, phone) {
  const sl = phone ? 12 : 16
  // keep the row inside the paper, clear of its rounded corners
  const x0 = g.pl + 18
  const avail = g.w - g.pr - 18 - x0
  const n = TAB_COUNT
  for (let fs = phone ? 12 : 14; fs >= 11; fs -= 0.5) {
    const pad = sl + fs * 1.1
    const lens = SECTIONS.map((x) => labelWidth(x.name, fs) + 2 * pad)
    const total = lens.reduce((a, b) => a + b, 0) - (n - 1) * sl
    if (total > avail) continue
    // spare room: a little more air at the ends (up to double), then centre the row
    const grow = Math.min((avail - total) / (2 * n), fs * 1.1)
    const L = lens.map((l) => l + 2 * grow)
    const used = total + 2 * n * grow
    return { x0: x0 + (avail - used) / 2, sl, fs, lens: L, wrap: false }
  }
  const tw = (avail + (n - 1) * sl) / n
  return { x0, sl, fs: phone ? 10.5 : 11, lens: Array(n).fill(tw), wrap: true }
}

// Inline style for a tab (also used for the copies that ride on a turning page)
export function tabStyle(g, i, side, sideOf) {
  const p = tabPos(g, i, side, sideOf)
  return {
    left: p.left + "px",
    top: p.top + "px",
    width: p.w ? p.w + "px" : undefined,
    height: p.h ? p.h + "px" : undefined,
    paddingLeft: p.lab != null ? p.lab + "px" : p.inset != null ? p.inset + "px" : undefined,
    paddingRight: p.inset != null ? "0" : undefined,
    minHeight: p.len ? p.len + "px" : undefined,
    fontSize: p.fs ? p.fs + "px" : undefined,
    paddingTop: p.cTop != null ? p.cTop + "px" : undefined,
    paddingBottom: p.cBot != null ? p.cBot + "px" : undefined,
    zIndex: p.z,
    "--sl": p.sl ? p.sl + "px" : undefined,
  }
}

// Tabs that change side during a page turn; they ride on the turning page. Wide: they cross to
// the other side of the spread. Narrow: a chapter's divider flips over the top to the back of the
// pad (its tab then hangs behind the book), or comes back to the front.
export function movingTabs(flip, mode) {
  if (!flip) return []
  const a = sectionOf(flip.from, mode)
  const b = sectionOf(flip.to, mode)
  return [0, 1, 2, 3, 4].filter((i) => i <= a !== i <= b)
}

// --- open <-> closed: the book is laid out in its new state and drawn as the old one at first
// (FLIP). flipMap(G, g) places things measured in layout G inside layout g, so that they line up
// with the book's starting transform: a point p of G sits at (p.x / sx + ox, p.y / sy) in g.

const hingeX = (q) => q.coverX + (q.m === "wide" ? 0 : q.coverW / 2)

export function flipMap(G, g) {
  const sx = G.w / g.w
  const sy = G.h / g.h
  return { sx, sy, ox: hingeX(g) - hingeX(G) / sx }
}

// the book's starting transform for a turn from layout G to layout g (book positioned at g.bx, g.by)
export function flipStart(G, g) {
  const { sx, sy } = flipMap(G, g)
  const tx = G.bx + hingeX(G) - g.bx - sx * hingeX(g)
  return `translate(${tx}px,${G.by - g.by}px) scale(${sx},${sy})`
}

// CSS transform for a layer of G-positioned things inside an element sitting at (x0, y0) of g
export function flipLayer(G, g, x0 = 0, y0 = 0) {
  const { sx, sy, ox } = flipMap(G, g)
  return `translate(${ox - x0}px,${-y0}px) scale(${1 / sx},${1 / sy})`
}
