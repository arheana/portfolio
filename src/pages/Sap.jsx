import CaseStudy from "../components/CaseStudy"
import { getCaseStudy } from "../data/caseStudies"

function Sap() {
  return <CaseStudy {...getCaseStudy("pama")} />
}

export default Sap
