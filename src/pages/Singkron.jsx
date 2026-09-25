import CaseStudy from "../components/CaseStudy"
import { getCaseStudy } from "../data/caseStudies"

function Singkron() {
  return <CaseStudy {...getCaseStudy("singkron")} />
}

export default Singkron
