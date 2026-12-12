import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import "../index.css"
import "../shared.css"
import "../home.css"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import SelectedWork from "../components/SelectedWork"
import Marquee from "../components/Marquee"
import About from "../components/About"
import OtherProjects from "../components/OtherProjects"
import Footer from "../components/Footer"

function Home() {
  const { hash } = useLocation()

  // links like "/#work" from the case studies land on the right section
  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <SelectedWork />
        <About />
        <OtherProjects />
      </main>

      <Footer />
    </>
  )
}

export default Home