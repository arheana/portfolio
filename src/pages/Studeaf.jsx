import CaseStudy from "../components/CaseStudy"
import { getCaseStudy } from "../data/caseStudies"

function Studeaf() {
  return <CaseStudy {...getCaseStudy("studeaf")} />
}

export default Studeaf
