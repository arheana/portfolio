import { Fragment, useLayoutEffect, useRef, useState } from "react"

// Paper cut-out behind a title strip, like the torn-paper labels in the designs:
// a straight-edged polygon that steps up over tall letters, dips under
// descenders and ends in slanted scissor cuts. The outline is traced from the
// word's rendered ink, so the paper follows every letter's real shape.
//
// Each word is its own piece (so long strips can still wrap); neighbouring
// pieces overlap across the space between them and read as one strip.

let canvas

// small deterministic PRNG, so a title always gets the same cut
function seededRandom(text) {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)

  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

// group a height profile into flat runs; tiny dips are filled so the paper
// never gets fiddly notches
function toRuns(profile, step, tolerance, minWidth) {
  const runs = []

  profile.forEach((value, i) => {
    const run = runs[runs.length - 1]

    if (run && Math.abs(value - run.h) <= tolerance) {
      run.h = Math.max(run.h, value)
      run.end = i + 1
    } else {
      runs.push({ start: i, end: i + 1, h: value })
    }
  })

  for (let i = 1; i < runs.length - 1; i++) {
    const run = runs[i]
    const lower = Math.min(runs[i - 1].h, runs[i + 1].h)

    if ((run.end - run.start) * step < minWidth && run.h < lower) {
      run.h = lower
    }
  }

  return runs
}

// Draw the word on a scratch canvas and read, column by column, how high and
// how low its ink actually reaches. Returns profiles in em-relative px,
// measured from the baseline, sampled every `step` px of the word.
function inkProfile(ctx, word, em) {
  const pad = Math.ceil(em * 0.6)
  const width = Math.ceil(ctx.measureText(word).width + pad * 2)
  const height = Math.ceil(em * 2.2)
  const baseline = Math.round(em * 1.4)

  canvas.width = width
  canvas.height = height
  ctx.font = canvas.dataset.font
  ctx.textBaseline = "alphabetic"
  ctx.fillStyle = "#000"
  ctx.clearRect(0, 0, width, height)
  ctx.fillText(word, pad, baseline)

  const { data } = ctx.getImageData(0, 0, width, height)
  const columns = []

  for (let x = 0; x < width; x++) {
    let top = -1
    let bottom = -1

    for (let y = 0; y < height; y++) {
      if (data[(y * width + x) * 4 + 3] > 90) {
        if (top < 0) top = y
        bottom = y
      }
    }

    columns.push(top < 0 ? null : { up: baseline - top, down: bottom - baseline })
  }

  return { columns, pad }
}

function buildShape(el, word, seed, first, last) {
  const style = getComputedStyle(el)
  const em = parseFloat(style.fontSize)
  const marker = el.querySelector(".paper-baseline")

  canvas ??= document.createElement("canvas")
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  canvas.dataset.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  ctx.font = canvas.dataset.font

  const random = seededRandom(seed)
  const jitter = (amount) => (random() - 0.5) * amount * em

  const baseline = marker.offsetTop
  const xHeight = ctx.measureText("x").actualBoundingBoxAscent
  const space = ctx.measureText(" ").width

  // keep canvas and page in step even if their text widths differ slightly
  const text = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE)
  const range = document.createRange()
  range.selectNodeContents(text)
  const scale = range.getBoundingClientRect().width / ctx.measureText(word).width || 1

  const { columns, pad } = inkProfile(ctx, word, em)
  const inked = columns.map((c, x) => (c ? x : -1)).filter((x) => x >= 0)
  const firstInk = inked[0]
  const lastInk = inked[inked.length - 1]

  // the paper hugs the ink with a margin: every column takes the tallest ink
  // within reach, and never drops below the x-height, so gaps between
  // letters stay covered
  const reach = Math.max(1, Math.round(em * 0.07))
  const floorUp = xHeight * 0.92
  const floorDown = em * 0.03
  const top = []
  const bottom = []

  for (let x = firstInk; x <= lastInk; x++) {
    let up = floorUp
    let down = floorDown

    for (let k = x - reach; k <= x + reach; k++) {
      const c = columns[k]
      if (c) {
        up = Math.max(up, c.up)
        down = Math.max(down, c.down)
      }
    }

    top.push(up)
    bottom.push(down)
  }

  const inkLeft = (firstInk - pad) * scale
  const inkRight = (lastInk - pad) * scale
  const step = scale

  const padTop = em * 0.08
  const padBottom = em * 0.09
  // outer ends get a scissor cut; inner ends reach well into the space so
  // neighbouring words overlap without a seam
  const padLeft = first ? em * (0.1 + random() * 0.1) : space * 0.5 + em * 0.08
  const padRight = last ? em * (0.1 + random() * 0.1) : space * 0.5 + em * 0.08
  const cutLeft = (amount) => (first ? jitter(amount) : 0)
  const cutRight = (amount) => (last ? jitter(amount) : 0)

  const left = inkLeft - padLeft
  const right = inkRight + padRight
  const xAt = (i) => inkLeft + i * step

  // walk a profile into points; `sign` -1 = above the baseline, 1 = below
  const edge = (runs, sign, pad) => {
    const points = []

    runs.forEach((run, r) => {
      const x0 = r === 0 ? left : xAt(run.start)
      const x1 = r === runs.length - 1 ? right : xAt(run.end)
      const slant = Math.min(em * 0.05, (x1 - x0) / 3)
      const y = (extra) => baseline + sign * (run.h + pad + extra)

      points.push([r === 0 ? x0 + cutLeft(0.12) : x0 + slant, y(jitter(0.05))])

      // a facet in the middle of long flat stretches
      if (x1 - x0 > em * 0.9) {
        points.push([(x0 + x1) / 2 + jitter(0.3), y(jitter(0.07))])
      }

      points.push([r === runs.length - 1 ? x1 + cutRight(0.12) : x1 - slant, y(jitter(0.05))])
    })

    return points
  }

  const tolerance = em * 0.07
  const minWidth = em * 0.12
  const topEdge = edge(toRuns(top, step, tolerance, minWidth), -1, padTop)
  const bottomEdge = edge(toRuns(bottom, step, tolerance, minWidth), 1, padBottom).reverse()

  const points = [
    ...topEdge,
    [right + cutRight(0.08), baseline - xHeight * 0.4],
    ...bottomEdge,
    [left + cutLeft(0.08), baseline - xHeight * 0.3],
  ]

  return {
    width: el.offsetWidth,
    height: el.offsetHeight,
    points: points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" "),
  }
}

function PaperWord({ word, seed, first, last }) {
  const ref = useRef(null)
  const [shape, setShape] = useState(null)

  useLayoutEffect(() => {
    const el = ref.current
    let frame = 0
    let alive = true

    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (alive) setShape(buildShape(el, word, seed, first, last))
      })
    }

    measure()
    // metrics change once the web font arrives, and with the fluid font size
    document.fonts?.ready.then(measure)
    document.fonts?.addEventListener("loadingdone", measure)
    const observer = new ResizeObserver(measure)
    observer.observe(el)

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.fonts?.removeEventListener("loadingdone", measure)
    }
  }, [word, seed, first, last])

  return (
    <span className="paper-word" ref={ref}>
      {shape && (
        <svg
          className="paper-shape"
          width={shape.width}
          height={shape.height}
          aria-hidden="true"
        >
          <polygon points={shape.points} />
        </svg>
      )}
      {word}
      <i className="paper-baseline" aria-hidden="true" />
    </span>
  )
}

function PaperCut({ text, tone = "pink", className = "" }) {
  const words = text.split(" ")

  return (
    <span className={`paper-cut paper-${tone} ${className}`}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <PaperWord
            word={word}
            seed={`${text}#${i}`}
            first={i === 0}
            last={i === words.length - 1}
          />
        </Fragment>
      ))}
    </span>
  )
}

export default PaperCut
