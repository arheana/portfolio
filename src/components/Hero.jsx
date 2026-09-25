import heroArt from "../design/pic.png"
import PaperCut from "./PaperCut"

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <p className="hero-intro">hi, i'm</p>

        <h1 className="paper-title">
          <span className="hero-name">Rhea!</span>

          <span className="hero-role">
            <span className="hero-a">a</span>
            <PaperCut text="product" tone="white" />
          </span>

          <PaperCut text="Designer" tone="pink" className="hero-designer" />
        </h1>

        <p className="hero-pills">
          <span className="pill pill-pink">
            THAT TURNS COMPLEX PROBLEMS
          </span>
          <span className="pill pill-yellow">
            INTO CLEAR DIGITAL EXPERIENCES.
          </span>
        </p>

        <div className="hero-meta">
          <p>BASED IN BALI</p>
          <p>
            AVAILABLE FOR WORK <span className="dot" />
          </p>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src={heroArt}
          alt="Portrait of Rhea on a polaroid, with a note reading designer, problem solver, creative mind"
        />
      </div>

      <a href="#work" className="scroll-down">
        SCROLL DOWN
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4v15M6 13l6 6 6-6" />
        </svg>
      </a>

    </section>
  )
}

export default Hero
