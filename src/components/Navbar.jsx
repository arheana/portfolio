import { useEffect, useState } from "react"

const links = [
  { id: "work", number: "01", label: "SELECTED WORK" },
  { id: "about", number: "02", label: "ABOUT" },
  { id: "other-projects", number: "03", label: "OTHER PROJECTS" },
  { id: "contact", number: "04", label: "CONTACTS" },
]

function Navbar() {
  const [active, setActive] = useState("work")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )

    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="navbar">
      <a href="/" className="logo">
        Rhea
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />
        </svg>
      </a>

      <div className="nav-links">
        {links.map(({ id, number, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
          >
            <span>{number}</span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
