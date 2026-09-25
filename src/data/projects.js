import payrollCover from "../design/payroll-cover-home.png"
import studeafCover from "../design/dribbble-cover.png"
import sapCover from "../design/sap-cover-web.jpg"

export const selectedProjects = [
  {
    id: "pupuk",
    tag: "WEB APP",
    title: "Payroll Management System",
    company: "PT Pupuk Indonesia",
    label: "INTERNSHIP PROJECT",
    category: "Enterprise",
    type: "Web Application",
    image: payrollCover,
  },

  {
    id: "studeaf",
    tag: "MOBILE",
    title: "Inclusive Learning Platform",
    company: "STUDEAF",
    label: "ACADEMY PROJECT",
    category: "Accessibility",
    type: "Mobile App",
    image: studeafCover,
  },

  {
    id: "cara",
    tag: "iOS",
    title: "Supporting Caregivers",
    company: "CARA",
    label: "ACADEMY PROJECT",
    category: "Accessibility",
    type: "iOS App",
    image: "/projects/cara/cover.jpg",
  },

  {
    id: "pama",
    tag: "WEB APP",
    title: "SAP Filling System",
    company: "PAMA",
    label: "INTERNSHIP PROJECT",
    category: "Enterprise",
    type: "Web Application",
    image: sapCover,
  },
]


// Singkron opens its case study; the rest open a "coming soon" page.
export const otherProjects = [
  {
    id: "singkron",
    title: "Practice Vocal Through Play",
    category: "Game",
    image: "/projects/singkron/cover.jpg",
  },

  {
    id: "competition-1",
    title: "Competition Project",
    category: "Competition",
    image: "/projects/competitions/project-1.jpg",
  },

  {
    id: "web-1",
    title: "Web Project",
    category: "Web",
    image: "/projects/web/project-1.jpg",
  },

  {
    id: "game-1",
    title: "Game Project",
    category: "Game",
    image: "/projects/games/project-1.jpg",
  },

  {
    id: "mobile-1",
    title: "Mobile Project",
    category: "Mobile",
    image: "/projects/mobile/project-1.jpg",
  },
]