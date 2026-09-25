import CaseStudy from "../components/CaseStudy"
import { getCaseStudy } from "../data/caseStudies"

function Payroll() {
  return <CaseStudy {...getCaseStudy("pupuk")} />
}

export default Payroll
