import CaseStudy from "../components/CaseStudy"
import { getCaseStudy } from "../data/caseStudies"

function Cara() {
  return <CaseStudy {...getCaseStudy("cara")} />
}

export default Cara
