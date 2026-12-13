// Content of Rhea's Journal (ported from the rhea-journal prototype).
// Anything in [brackets] is still a placeholder — ask Rhea before filling it in.

export const SECTIONS = [
  { name: "selected work", title: "Selected Work" },
  { name: "about me", title: "About me" },
  { name: "Other Projects", title: "Other Projects" },
  { name: "behind the work", title: "Behind the Work" },
  { name: "contact", title: "Contact" },
]

// Artwork layers per project, in % of the artwork box.
// d = entrance delay, ex/ey/es = entrance offset/scale, h = hover [x, y, rotate, scale], o = transform-origin
// Other projects: whole phones (never cropped), each on its own composition
// Singkron: three phones standing in a row on a striped, pixel-sunset band
const SINGKRON_ART = {
  ar: "552/368",
  layers: [
    { ph: "shape", v: "sk-band", ar: "2.25", l: 2, t: 38, w: 96, z: 0, d: 0, ey: "0%", es: 0.9, h: ["0%", "0%", "0deg", 1.02] },
    { ph: "phone", full: true, src: "singkron-technique.jpg", alt: "Singkron technique list: straight, vibrato and belt", l: 9, t: 12, w: 25, z: 1, d: 0.14, o: "50% 100%", h: ["-6%", "-2%", "-3deg", 1] },
    { ph: "phone", full: true, src: "singkron-surf.jpg", alt: "Singkron Straight level: a pixel-art surfer kept steady by a held note", l: 37.5, t: 4, w: 25, z: 2, d: 0.06, o: "50% 100%", h: ["0%", "-4%", "0deg", 1.04] },
    { ph: "phone", full: true, src: "singkron-summary.jpg", alt: "Singkron summary with the AI technique analysis", l: 66, t: 12, w: 25, z: 1, d: 0.22, o: "50% 100%", h: ["6%", "-2%", "3deg", 1] },
  ],
}

// Info BMKG: a staggered cascade, top left to bottom right, over a tall rounded BMKG-blue panel
const BMKG_ART = {
  ar: "552/368",
  layers: [
    { ph: "shape", v: "bm-panel", ar: "0.72", l: 31, t: 0, w: 48, z: 0, d: 0, ey: "0%", es: 0.9, h: ["0%", "0%", "0deg", 1.02] },
    { ph: "phone", full: true, src: "bmkg-glosarium.jpg", alt: "Info BMKG redesign: the Glosarium list", l: 12, t: 0, w: 24, z: 1, d: 0.14, o: "50% 100%", h: ["-5%", "-3%", "0deg", 1] },
    { ph: "phone", full: true, src: "bmkg-beranda.jpg", alt: "Info BMKG redesign: the home screen with local weather and the latest earthquake", l: 38, t: 6, w: 24, z: 2, d: 0.06, o: "50% 100%", h: ["0%", "-3%", "0deg", 1.04] },
    { ph: "phone", full: true, src: "bmkg-gempa.jpg", alt: "Info BMKG redesign: the earthquake page with magnitude, depth and location", l: 64, t: 12, w: 24, z: 3, d: 0.22, o: "50% 100%", h: ["5%", "-3%", "0deg", 1] },
  ],
}

// Open app (thesis): the two first screens compared in the thesis, OCTO Mobile (open app) and BRImo,
// side by side on an offset peach tile with a dot grid
const OPENAPP_ART = {
  ar: "552/368",
  layers: [
    { ph: "shape", v: "oa-tile", ar: "1.35", l: 14, t: 16, w: 72, z: 0, d: 0, ey: "0%", es: 0.9, h: ["0%", "0%", "0deg", 1.02] },
    { ph: "phone", full: true, src: "openapp-octo.jpg", alt: "OCTO Mobile open app: features and a sign-up prompt before an account exists", l: 23, t: 2, w: 26, z: 2, d: 0.06, o: "50% 100%", h: ["-4%", "-3%", "-2deg", 1.03] },
    { ph: "phone", full: true, src: "openapp-brimo.jpg", alt: "BRImo first screen: a promo banner, a fast menu and a login button", l: 53, t: 10, w: 26, z: 1, d: 0.16, o: "50% 100%", h: ["4%", "-3%", "2deg", 1.03] },
  ],
}

// Cara: the blue blob, a scatter of stars, and the two phones on top (as in the cover)
const CARA_ART = {
  ar: "552/368",
  layers: [
    { img: "cara-blob.png", l: 16, t: 20, w: 78, z: 0, d: 0, ey: "0%", es: 0.75, h: ["0%", "0%", "0deg", 1.05] },
    { img: "cara-stars.png", l: 74, t: -6, w: 30, z: 0, d: 0.3, ey: "-10%", h: ["3%", "-4%", "6deg", 1.04] },
    { img: "cara-stars.png", l: -6, t: 2, w: 22, z: 0, d: 0.36, ey: "-10%", h: ["-4%", "-4%", "-6deg", 1.04] },
    { img: "cara-phones.png", alt: "Cara daily routine and morning routine screens on iPhone", l: -5, t: -12, w: 108, z: 2, d: 0.1, o: "50% 100%", h: ["0%", "-2%", "0deg", 1.04] },
  ],
}

// PAMA (as Rhea's reference): All Documents on a PAMA-blue panel that runs off the left edge,
// Rack Overview on a pale lavender panel with a slanted side that runs off the right edge
const PAMA_ART = {
  ar: "1036/474",
  bleed: "r",
  layers: [
    { ph: "shape", v: "pama-blue", ar: "0.97", l: -6, t: 8, w: 41, z: 0, d: 0, ex: "-10%", ey: "0%", es: 1, h: ["-1%", "0%", "0deg", 1] },
    { ph: "shape", v: "pama-soft", ar: "1.52", l: 48, t: 8, w: 62, z: 0, d: 0.05, ex: "10%", ey: "0%", es: 1, h: ["1%", "0%", "0deg", 1] },
    { img: "pama-documents.png", alt: "PAMA All Documents table with document statuses", card: true, l: 0, t: 16, w: 47, z: 1, d: 0.1, ex: "-15%", ey: "0%", o: "100% 50%", h: ["-2%", "-2%", "0deg", 1.02] },
    { img: "pama-racks.png", alt: "PAMA Rack Overview showing which rack slots are filled", card: true, l: 55.5, t: 15, w: 47, z: 1, d: 0.18, ex: "15%", ey: "0%", o: "0% 50%", h: ["2%", "-2%", "0deg", 1.02] },
  ],
}

export const ART = {
  payroll: {
    ar: "615/350",
    bleed: "l",
    top: true,
    layers: [
      { img: "payroll-screen-1.png", l: 63, t: -33, w: 44, z: 1, d: 0.18, ex: "30%", ey: "0%", h: ["-7%", "-4%", "-3deg", 1] },
      { img: "payroll-screen-2.png", l: 63, t: 27, w: 44, z: 1, d: 0.28, ex: "30%", ey: "0%", h: ["-11%", "0%", "2deg", 1] },
      { img: "payroll-screen-3.png", l: 63, t: 76, w: 44, z: 1, d: 0.38, ex: "30%", ey: "0%", h: ["-7%", "3%", "-2deg", 1] },
      { img: "payroll-laptop.png", alt: "Payroll dashboard on a laptop", l: -7, t: 8, w: 64, z: 2, d: 0, ex: "-14%", ey: "0%", o: "20% 100%", h: ["0%", "-3%", "-1deg", 1.04] },
    ],
  },
  studeaf: {
    ar: "552/368",
    layers: [
      { img: "studeaf-blob.png", l: 9.6, t: 4.6, w: 84.2, z: 0, d: 0, ey: "0%", es: 0.75, h: ["0%", "0%", "0deg", 1.06] },
      { img: "studeaf-left.png", l: 8.7, t: 22, w: 37.9, z: 1, d: 0.14, o: "50% 100%", h: ["-8%", "2%", "-4deg", 1] },
      { img: "studeaf-right.png", l: 56.5, t: 22, w: 37.9, z: 1, d: 0.22, o: "50% 100%", h: ["8%", "2%", "4deg", 1] },
      { img: "studeaf-center.png", alt: "Studeaf learning screens on iPhone", l: 35.3, t: 14.7, w: 33, z: 2, d: 0.06, o: "50% 100%", h: ["0%", "0%", "0deg", 1.06] },
    ],
  },
  cara: CARA_ART,
  pama: PAMA_ART,
  singkron: SINGKRON_ART,
  bmkg: BMKG_ART,
  openapp: OPENAPP_ART,
}

// Every page of the journal, in order. s = chapter (index into SECTIONS).
// Project titles can be [lead-in, point]: the point is set in ink italic, the lead-in in the soft roman.
export const PAGES = [
  {
    s: 0, type: "project", key: "payroll", align: "left", tag: "Enterprise",
    logo: "logo-payroll.png", logoAlt: "Danantara Indonesia and Pupuk Indonesia",
    title: ["Payroll", "Management"],
    mc: "#3D6FB6",
    kpis: [["9 to 1", "modules"], ["2 to 1", "overtime pages"]],
    desc: "I structured interconnected payroll, employee, tax, and configuration workflows into a clearer enterprise system.",
    skills: ["Enterprise UX", "System Thinking", "Workflow Design"], color: "var(--lime)",
  },
  {
    s: 0, type: "project", key: "studeaf", align: "right", tag: "Accessibility",
    logo: "logo-studeaf.png", logoAlt: "Studeaf",
    title: ["Inclusive", "Learning Platform"],
    mc: "#C77A00",
    kpis: [["100%", "task success"], ["5", "Deaf testers"]],
    desc: "I explored the learning barriers Deaf students face and turned them into real-time captions and 3D BISINDO sign visualization.",
    skills: ["UX Research", "Accessibility", "Inclusive Design"], color: "#F4D9A6",
  },
  {
    s: 0, type: "project", key: "cara", align: "left", tag: "iOS",
    logo: "logo-cara.png", logoAlt: "Cara",
    title: ["Supporting", "Caregivers"],
    mc: "#3D6FB6",
    kpis: [["3", "core flows"], ["6", "person team"]],
    desc: "An iOS app that helps young caregivers manage caregiving while keeping their own routines, goals, and wellbeing.",
    skills: ["iOS Design", "User Interviews", "Accessibility"], color: "var(--sky)",
  },
  {
    s: 0, type: "project", key: "pama", align: "right", tag: "Enterprise",
    logo: "logo-pama.png", logoAlt: "PAMA FIX",
    title: ["SAP", "Filling System"],
    mc: "#C77A00",
    kpis: [["2", "approval flows"], ["6", "system states"]],
    desc: "I turned borrowing, returning, and warehouse processes into clear approval flows and system states for back-office users.",
    skills: ["Enterprise UX", "System States", "Approval Flows"], color: "#D9E8B0",
  },
  {
    s: 1, type: "about",
    title: "About me",
    intro: <>I’m a <em>Product Designer</em> who turns complex back-office systems into clear, usable interfaces. I care just as much about craft, down to the small details that make a product feel considered.</>,
    linkedin: "https://www.linkedin.com/in/rhea-aulia-rizqika-fitriani-3b44362a1",
    skills: ["User Research", "UI/UX Design", "Usability Testing", "Swift UI"],
    timeline: [
      { when: "2024 — 2025", role: "UI/UX Designer Intern", org: "PT DOT Indonesia", text: "Brand identity and web design for architecture and creative studios." },
      { when: "2026 — Present", role: "iOS Developer Intern", org: "Apple Developer Academy @Bali", text: "Lead designer on two flagship enterprise products. Grew design system from 40 to 120+ components." },
    ],
  },
  {
    s: 1, type: "awards",
    awardsTitle: ["10+ UI/UX", "competition awards"],
    awards: [
      ["1st Place in UI/UX Design at Technoday", "Issued by Universitas Negeri Semarang — 2025", "National competition"],
      ["Best User Interface at VWO", "Issued by Universitas Indonesia — 2024", "International competition"],
      ["2nd Place in UI/UX Design at Cite UP", "Issued by Universitas Pertamina — 2024", "National competition"],
      ["1st Place in UI/UX Design at INFEST", "Issued by Universitas Tanjungpura — 2024", "National competition"],
      ["2nd Place in UI/UX Design at The ACE", "Issued by Universitas Diponegoro — 2024", "National competition"],
    ],
    moreAwards: "#",
  },
  {
    s: 2, type: "project", key: "singkron", align: "left", tag: "Game",
    logo: "logo-singkron.png", logoAlt: "Singkron",
    title: ["Vocal Practice", "Through Play"],
    mc: "#D9682B",
    kpis: [["3", "vocal techniques"], ["2", "pixel-art levels"]],
    desc: "Our team turned repetitive vocal exercises into scenes that react to your voice; I designed the interface and drew the pixel-art levels.",
    skills: ["UI Design", "Pixel Illustration", "Gamification"], color: "#F6C27A",
  },
  {
    s: 2, type: "project", key: "bmkg", align: "right", tag: "Mobile",
    title: ["Info BMKG", "Redesign"],
    mc: "#0033CC",
    kpis: [["90", "SUS score"], ["5", "testers"]],
    desc: "A calmer redesign concept for Info BMKG: regrouped content, a quieter palette, and a readable earthquake map.",
    skills: ["UX Research", "UI Design", "Usability Testing"], color: "#BFD0FF",
  },
  {
    s: 2, type: "project", key: "openapp", align: "left", tag: "Research",
    title: ["Open App Experience", "in M-Banking"],
    mc: "#2C88BD",
    kpis: [["126", "respondents"], ["9 of 9", "hypotheses held"]],
    desc: "My thesis measured what turns a look around an m-banking app, before sign-up, into wanting to use it. Security mattered most.",
    skills: ["Quantitative Research", "Fintech", "Onboarding"], color: "#FEB88B",
  },
  { s: 3, type: "snapshot", title: "On the Mic", sub: "Events I hosted, from the rundown to the closing line", lay: "st", imgs: ["snap-mc-1.jpg", "snap-mc-2.jpg"] },
  { s: 3, type: "snapshot", title: "Giving Back", sub: "Social service days with kids, and a river clean-up with Environmental Green Society", lay: "st", imgs: ["snap-kids-1.jpg", "snap-kids-2.jpg"] },
  { s: 3, type: "snapshot-more", hand: "at the river", lay: "st", imgs: ["snap-river-1.jpg", "snap-river-2.jpg"] },
  { s: 3, type: "snapshot", title: "In Front of the Lens", sub: "Shoots I’ve modeled for", lay: "hh", imgs: ["snap-model-1.jpg", "snap-model-2.jpg"] },
  {
    s: 4, type: "contact",
    title: "Let’s work together",
    sub: "Based in Bogor, Indonesia (GMT +7)",
    photo: "contact-photo.jpg", photoAlt: "Rhea standing beside the Kotek showcase booth",
    // one word and an outline icon each, the same for every way to reach Rhea (the email and résumé links are still to come)
    links: [
      { label: "Email", href: "mailto:hello@rheaulia.com", icon: "mail" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rhea-aulia-rizqika-fitriani-3b44362a1", external: true, icon: "linkedin" },
      { label: "Résumé", href: "#", icon: "file" },
    ],
  },
]

// Full-screen case study pages. The content is the previous portfolio's
// (data/caseStudies.jsx); id = its entry there, strip = the page's accent colour.
// Order is the "Next project" order.
export const CASES = {
  payroll: { id: "pupuk", strip: "var(--lime)" },
  studeaf: { id: "studeaf", strip: "#F4D9A6" },
  cara: { id: "cara", strip: "var(--sky)" },
  pama: { id: "pama", strip: "#D9E8B0" },
  singkron: { id: "singkron", strip: "#F6C27A" },
  bmkg: { id: "bmkg", strip: "#BFD0FF" },
  openapp: { id: "openapp", strip: "#FEB88B" },
}

export const CASE_ORDER = ["payroll", "studeaf", "cara", "pama", "singkron", "bmkg", "openapp"]
