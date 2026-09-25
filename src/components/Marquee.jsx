const phrase = "DESIGN IS HOW IT WORKS"

function Marquee() {
  const items = Array.from({ length: 12 })

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((_, i) => (
          <span key={i}>{phrase}</span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
