import { useEffect, useRef, useState } from "react"

// A single horizontally scrolling row with round chevrons: the left one shows
// while there's content hidden to the left, the right one while there's more
// to the right. `className` styles the scrolling track itself.
function ScrollRow({ className, label, children }) {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const update = () => {
      setCanPrev(track.scrollLeft > 4)
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
    }

    update()
    track.addEventListener("scroll", update, { passive: true })

    // card sizes change with the viewport, and images can arrive late
    const observer = new ResizeObserver(update)
    observer.observe(track)
    for (const child of track.children) observer.observe(child)

    return () => {
      track.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [])

  const scroll = (direction) => {
    const track = trackRef.current
    track?.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <div className="scroll-row">
      <div className={className} ref={trackRef} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>

      <button
        type="button"
        className="scroll-chevron scroll-prev"
        aria-label="Scroll left"
        aria-hidden={!canPrev}
        tabIndex={canPrev ? 0 : -1}
        onClick={() => scroll(-1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>

      <button
        type="button"
        className="scroll-chevron scroll-next"
        aria-label="Scroll right"
        aria-hidden={!canNext}
        tabIndex={canNext ? 0 : -1}
        onClick={() => scroll(1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default ScrollRow
