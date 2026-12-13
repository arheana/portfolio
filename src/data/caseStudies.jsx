// Content for each project page, rendered by components/CaseStudy.jsx.
// Order here is the "next project" order (the last one wraps to the first):
// the four selected projects as on the home page, then Singkron.

import payrollCover from "../design/payroll-cover-home.png"
import payrollDecisionBefore from "../design/payroll-decision-before.png"
import payrollDecisionAfter from "../design/payroll-decision-after.png"
import studeafCover from "../design/dribbble-cover.png"
import caraCover from "../design/cara-cover.png"
import sapCover from "../design/sap-cover-web.jpg"
import payrollDetailState from "../design/payroll-detail-state.png"
import payrollAddState from "../design/payroll-add-state.png"
import payrollEditState from "../design/payroll-edit-state.png"
import payrollDeleteState from "../design/payroll-delete-state.png"
import payrollEmptyState from "../design/payroll-empty-state.png"
import payrollUploadState from "../design/payroll-upload-state.png"
import payrollSyncState from "../design/sync-state.mp4"

export const caseStudies = [
  {
    id: "pupuk",
    name: "Payroll Management System",

    hero: {
      eyebrow: "INTERNSHIP PROJECT • 2024",
      title: ["Payroll", "Management"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "DURATION", value: "4 months" },
        { label: "TYPE", value: "Enterprise Web Application" },
      ],
      tools: ["Figma"],
      cover: payrollCover,
      coverAlt: "Pupuk Indonesia payroll management system",
      note: "Enterprise project ♡",
    },

    story: {
      paragraphs: [
        "Pupuk Indonesia's payroll platform brings together employee, payroll, tax, and administrative processes in one back-office system.",
      ],
      sideLabel: "my contribution ↓",
      side: [
        "I designed and iterated on multiple modules while collaborating with project managers, QA, frontend developers, database designers, other UI/UX designers, and clients.",
      ],
    },

    challenge: {
      title: ["Where It Got", "Complicated"],
      subtitle: "Designing for complexity!",
      paragraphs: [
        "The system consisted of multiple interconnected modules. Each had its own requirements, yet together they needed to feel like one cohesive product.",
      ],
      tags: [
        "Employee Management",
        "Payroll",
        "Pre-Payroll",
        "Payroll Configuration",
        "Overtime",
        "Tax",
        "Merit",
        "Payslip",
        "Notifications",
      ],
    },

    process: {
      // the steps are animations: stacked one per row so each plays at full width
      stacked: true,
      steps: [
        {
          title: "Understand",
          flow: { src: "/flows/payroll-understand.html?v=4", w: 940, h: 580 },
          alt: "Animation: reviewing the blueprint, Gantt chart and database schema before designing the payroll system",
          paragraphs: [
            "I reviewed project requirements, system blueprints, database structures, and existing information to understand how the different modules and data were connected.",
          ],
        },
        {
          title: "Structure",
          flow: { src: "/flows/payroll-structure.html?v=4", w: 1020, h: 620 },
          alt: "Animation: database fields and foreign keys mapped onto the columns of the overtime configuration table",
          paragraphs: [
            "I translated requirements into user flows, wireframes, page hierarchies, and information structures.",
            "One focus was organizing related information so users could scan and understand it more easily.",
          ],
        },
        {
          title: "Design & Iterate",
          flow: { src: "/flows/payroll-iterate.html?v=4", w: 1040, h: 610 },
          alt: "Animation: feedback from a team review session leading into the iterated Perhitungan Gaji screen",
          paragraphs: [
            "I developed high-fidelity interfaces across multiple payroll modules, including forms, tables, dashboards, detail pages, and approval flows.",
            "Designs were continuously reviewed with clients, PMs, QA, frontend developers, and other designers.",
          ],
          chips: ["Add", "Edit", "Delete", "Empty", "Filled", "Sync", "Approval", "Validation"],
        },
      ],
    },

    calls: {
      title: ["The Calls", "Worth Talking About"],
      items: [
        {
          title: "Surfacing related configuration details in context",
          // each part beside the real screen it's about, sides alternating like the process steps
          rows: [
            {
              title: "The problem",
              paragraphs: [
              <>
                Overtime pay is configured <strong>at the company level</strong>,
                where each company defines the calculation method and the{" "}
                <strong>multiplier applied per phase</strong>. On the overtime
                management page, however, admins{" "}
                <mark className="pink">only saw the final total</mark>, with no
                visibility into how that number was formed.
              </>,
              <>
                To verify accuracy or resolve discrepancies, they had to{" "}
                <mark className="pink">navigate back to the configuration
                page</mark>, find the relevant setup, and mentally map it
                against the employee's data.
              </>,
              ],
              src: payrollDecisionBefore,
              frame: true, // a bare screenshot, so it gets a hairline edge
              // the part that changed, outlined over the screen (percent of the image)
              mark: { left: 19, top: 42.5, width: 79.4, height: 24.8, label: "Phase multipliers, only here" },
              alt: "Overtime configuration page with the multiplier set per phase",
              caption: "Before: the phase multipliers lived only in the company's overtime configuration",
            },
            {
              title: "What I did",
              paragraphs: [
              <>
                I brought the{" "}
                <mark>per-phase breakdown of duration, multiplier, and
                nominal</mark>{" "}
                directly into each employee's overtime detail. The configuration
                logic and the employee data now speak to each other{" "}
                <strong>in one place</strong>, so admins no longer have to
                switch between two pages to piece the full picture together.
              </>,
              ],
              src: payrollDecisionAfter,
              frame: true, // a bare screenshot, so it gets a hairline edge
              mark: { left: 18.9, top: 60.6, width: 79.4, height: 16.6, label: "Now in each employee's overtime" },
              alt: "Employee overtime detail with a per-phase breakdown",
              caption: "After: each overtime entry expands into its phases, with duration, multiplier, and nominal",
            },
          ],
          // what the change gives admins, stated plainly in a box after the rows
          reasonTitle: "Why it matters",
          reason: <>Admins can now see how every overtime total was formed <strong>right where they check it</strong>, without jumping between pages.</>,
        },
        {
          title: "Not just one screen, but one system",
          paragraphs: [
            <>
              Rather than designing individual screens in isolation, I worked across multiple modules while maintaining consistent patterns for{" "}
              <mark>forms</mark>, <mark>tables</mark>, <mark>navigation</mark>, data presentation, actions,{" "}
              <mark>system states</mark>, and <mark>approval</mark> interactions.
            </>,
          ],
        },
        {
          title: "Key screens",
          layout: "carousel", // one screen at a time, scrolled sideways
          rows: [
            {
              src: payrollDetailState,
              title: "Detail view",
              paragraphs: ["Records are laid out in a two-column table, so related values can be read side by side."],
            },
            {
              src: payrollAddState,
              title: "Add form",
              paragraphs: ["Fields are grouped in pairs with required markers, and Save stays disabled until the form is complete."],
            },
            {
              src: payrollEditState,
              title: "Edit form",
              paragraphs: ["Existing values come prefilled, and nested rows like job families can be added or edited inline."],
            },
            {
              src: payrollDeleteState,
              title: "Delete confirmation",
              paragraphs: ["A confirmation dialog warns that deleting is permanent before anything is removed."],
            },
            {
              src: payrollEmptyState,
              title: "Empty state",
              paragraphs: ["An empty table says there's no data yet instead of looking broken, and the upload action stays at hand."],
            },
            {
              src: payrollUploadState,
              title: "Upload",
              paragraphs: ["A modal lets admins upload deductions in bulk, with the company and period set before the file is added."],
            },
            {
              video: payrollSyncState,
              title: "Data sync",
              paragraphs: ["One click on Sync pulls master data from the source system; the table shows a processing state while it runs, and the last sync time stays in view."],
            },
          ],
        },
      ],
    },

    // each result as the change it made: the old state struck out, the new one beside it
    outcomes: [
      { from: "Details scattered across pages", title: "Clearer information hierarchy" },
      { from: "Each module designed in its own way", title: "Consistent patterns across modules" },
      { from: "Requirements as separate screens", title: "One cohesive enterprise system" },
    ],

    reflection: {
      heading: ["What I'd do", "differently"],
      // the answer to the heading first, then the learnings as cards
      next: {
        text: <>Validate workflows and information architecture <mark>earlier and more often</mark>.</>,
        note: "Requirements kept evolving throughout the project. Earlier validation would surface those changes sooner and cut unnecessary iterations.",
      },
      learnings: [
        {
          icon: "system",
          lead: "Understand the system before the screen.",
          text: "Consider how information is structured before deciding how it appears.",
        },
        {
          icon: "pattern",
          lead: "Consistency is part of UX.",
          text: "Consistent patterns mean users don't have to relearn the interface in each module.",
        },
        {
          icon: "team",
          lead: "Design improves through collaboration.",
          text: "Feedback from the client, QA, and developers caught what design alone couldn't see.",
        },
      ],
    },
  },

  {
    id: "studeaf",
    name: "STUDEAF",

    hero: {
      eyebrow: "UI/UX COMPETITION • MOBILE",
      title: ["Inclusive", "Learning Platform"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "TechnoDay 2025 UI/UX Competition" },
        { label: "TEAM", value: "Kuda Baik (team of 3)" },
      ],
      tools: ["Figma", "Maze", "Google Forms", "Google Meet"],
      cover: studeafCover,
      coverAlt: "STUDEAF mobile application",
      note: "designing for everyone ♡",
    },

    story: {
      paragraphs: [
        "STUDEAF began with a simple question. What does a lecture look like to a student who can't hear it? Our answer was a mobile app that turns a lecturer's voice into live captions and Indonesian Sign Language, so Deaf students can follow class without waiting for an interpreter.",
      ],
      sideLabel: "what we found ↓",
      side: [
        <>We listened to 14 Deaf students at Universitas Brawijaya and to the Akar Tuli Malang community. <strong>More than 90%</strong> of them told us the same story. Lectures were hard to follow, discussions moved too fast, and talking with lecturers and classmates took real effort.</>,
        <>Sign language interpreters (JBI) were hard to find and cost <strong>Rp150,000–200,000 per hour</strong>. The translator apps we found mostly spoke ASL, and none of them fully supported BISINDO, the sign language Deaf Indonesians actually use every day.</>,
      ],
    },

    challenge: {
      title: ["Making Learning", "More Accessible"],
      subtitle: "Designing for access!",
      paragraphs: [
        "Most of what students learn still arrives as speech, and the interpreters Deaf students rely on rarely have schedules that match their classes.",
        "So we kept coming back to one question. How might we help Deaf students understand a lesson on their own, without leaning entirely on an interpreter?",
      ],
      tags: ["Lectures", "Note-taking", "Interpreter cost", "Inclusive discussion"],
    },

    process: {
      method: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      wide: true,
      steps: [
        {
          title: "Empathize",
          flow: { src: "/flows/studeaf-empathize.html?v=7", w: 1000, h: 698 },
          image: "/projects/studeaf/empathy-map.jpg",
          alt: "Empathy map built from interviews with Deaf students",
          paragraphs: [
            "We began by listening. We held in-depth interviews over Google Meet and sent a questionnaire that reached 14 Deaf respondents.",
            "Everything we heard went onto an empathy map of what they said, thought, did, and felt. One line stayed with us. “It's hard to understand the lecturer when they face the whiteboard or walk around.”",
          ],
        },
        {
          title: "Define",
          flow: { src: "/flows/studeaf-define.html?v=6", w: 1000, h: 391, interactive: true },
          image: "/projects/studeaf/pain-points.jpg",
          alt: "Ten pain points grouped from the research",
          paragraphs: [
            "When we sorted those notes into an affinity map and a customer journey map, ten pain points rose to the surface. They ranged from interpreter schedules that clashed with classes to the struggle of taking notes while watching someone sign.",
            "We turned them into three How Might We questions about learning independently, understanding explanations clearly, and helping Deaf and hearing students talk with each other.",
          ],
        },
        {
          title: "Ideate",
          flow: { src: "/flows/studeaf-ideate.html?v=6", w: 1000, h: 407, interactive: true },
          image: "/projects/studeaf/information-architecture.jpg",
          alt: "STUDEAF information architecture",
          paragraphs: [
            "Solution mapping matched each question with an idea, and five features made the cut. Real-time avatar translation and automatic summaries take care of the classroom, while an inclusive forum, interpreter booking, and system feedback take care of everything around it.",
            "We then laid them out in an information architecture where every feature branches straight from the home screen.",
          ],
        },
        {
          title: "Prototype & Test",
          flow: { src: "/flows/studeaf-prototype.html?v=5", w: 1000, h: 569, interactive: true },
          image: "/projects/studeaf/wireframes.jpg",
          alt: "STUDEAF low-fidelity wireframes",
          paragraphs: [
            "We sketched low-fidelity wireframes for every flow first, then refined them into a high-fidelity prototype in Figma. Finally we put it in front of Deaf users and tested it remotely through Maze.",
          ],
          chips: ["Speech", "Caption", "Sign", "Summary", "Forum", "JBI"],
        },
      ],
    },

    calls: {
      title: ["The Ideas Behind", "the Experience"],
      items: [
        {
          title: "Turning a lecture into captions and signs",
          paragraphs: [
            <>Lip-reading stops working the moment a lecturer turns to the whiteboard or walks across the room, and an interpreter isn't always there to fill the gap. So we put <strong>real-time speech-to-text</strong> and <strong>3D sign language visualization</strong> right on the student's phone.</>,
          ],
          // the real Figma prototype screens, played in order with the taps shown
          proto: { src: "/flows/studeaf-call-caption.html?v=8", w: 360, h: 710 },
          reason: <>We made <strong>BISINDO</strong> the default because it grew out of the Deaf community itself and is the language most Deaf Indonesians use. <strong>SIBI</strong>, the signed system taught in formal schools, is still there as a second option.</>,
        },
        {
          title: "Notes that are ready when class ends",
          paragraphs: [
            "Respondents kept telling us how hard it was to take notes while watching an interpreter. Rather than asking them to do both, we let STUDEAF write the notes for them.",
            <>When a session ends, students receive an <strong>AI summary</strong> of the key points. They can edit it, keep it, or publish it to the forum, where <strong>AI suggests the topics</strong> for them.</>,
          ],
          // the real Figma prototype screens, played in order with the taps shown
          proto: { src: "/flows/studeaf-call-summary.html?v=8", w: 360, h: 710 },
        },
        {
          title: "Building an ecosystem, not just a translator",
          paragraphs: [
            "Translation takes care of the lecture, but learning doesn't end there. Deaf students also needed people around them, from classmates to learn with to interpreters they could trust.",
            <>In the forum, every post shows whether its author is <strong>Teman Tuli</strong> or <strong>Teman Dengar</strong>. And when a real person is still needed, students can find a <strong>verified interpreter</strong> nearby, book a time, and rate the session afterwards.</>,
          ],
          // the real Figma prototype screens, played in order with the taps shown
          proto: { src: "/flows/studeaf-call-jbi.html?v=8", w: 360, h: 710 },
        },
        {
          title: "Testing what we assumed",
          paragraphs: [
            "We tested the prototype with five Deaf users through Maze, then sat down with each of them to hear about the experience beyond whether they finished the tasks.",
          ],
          metrics: [
            { value: "100%", label: "Task success" },
            { value: "76", label: "Usability score" },
            { value: "33.26%", label: "Misclick rate" },
            { value: "63.68s", label: "Average duration" },
          ],
          reasonTitle: "What the numbers hid",
          reason: <>Every participant finished the tasks, yet a usability score of 76 only lands in the medium range. In the interviews, people liked the design but said it took time to get used to, and several asked for <strong>a guide that explains how the app works</strong>.</>,
        },
      ],
    },

    outcomes: [
      { from: "Waiting for an interpreter's schedule", title: "Live captions and signs on any phone" },
      { from: "Taking notes while watching signs", title: "AI summaries ready after every session" },
      { from: "Learning apart from hearing classmates", title: "One forum for Deaf and hearing students" },
    ],

    reflection: {
      heading: ["What I'd do", "differently"],
      next: {
        text: <>Test the new guide again to see whether it <mark>brings the misclick rate down</mark>.</>,
        note: "The guide was our answer to a 33% misclick rate and a medium usability score, but we never got to measure it. I'd also like to explore text-to-sign for hearing students, so the conversation can flow both ways.",
      },
      learnings: [
        {
          icon: "team",
          lead: "Design from lived experience.",
          text: "Talking with Deaf students set the direction of the product, so accessibility was never an add-on.",
        },
        {
          icon: "test",
          lead: "Success rate isn't the whole story.",
          text: "Every participant finished the tasks, but it was the interviews that showed where they still hesitated.",
        },
        {
          icon: "guide",
          lead: "Visibility isn't enough.",
          text: "An accessible experience also needs clear guidance, so people understand how it works.",
        },
      ],
    },
  },

  {
    id: "cara",
    name: "CARA",

    hero: {
      eyebrow: "ACADEMY PROJECT • iOS",
      title: ["Supporting", "Caregivers"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "iOS Application" },
        { label: "TEAM", value: "Team of 6" },
      ],
      tools: ["Sketch", "SF Symbols", "Xcode"],
      cover: caraCover,
      coverAlt: "CARA iOS application",
      note: "care for the caregiver ♡",
    },

    story: {
      paragraphs: [
        "A stroke can turn a son or a daughter into a caregiver overnight. CARA is an iOS app that helps these young family caregivers look after a loved one at home, with clear daily routines, a record everyone in the family can follow, and guides for the tasks nobody taught them.",
      ],
      sideLabel: "what we found ↓",
      side: [
        <>We interviewed family caregivers and the nurses who send them home after discharge. Almost every caregiver described the same beginning. It happened suddenly, <strong>nobody had prepared them</strong>, and they learned by doing.</>,
        <>The nurses saw the other side. First-time caregivers were often <strong>afraid of the medical tasks</strong>, from cleaning wounds to caring for a tracheostomy, and the instructions given at discharge rarely had time to cover everything.</>,
      ],
    },

    challenge: {
      title: ["Supporting the Person", "Behind the Care"],
      subtitle: "Young caregivers juggle a lot!",
      paragraphs: [
        "Young caregivers balance a parent's recovery with school, work, and a life of their own. Most of them share the care in shifts with a sibling or a parent, and they keep track of it on a notepad or in their heads.",
        "So we asked ourselves one question. How might we give them the structure of a care plan without turning their life into another project to manage?",
      ],
      tags: ["Daily routines", "Shift handovers", "Care know-how", "Their own time"],
    },

    process: {
      method: ["Interview", "Synthesize", "Design", "Build"],
      wide: true,
      steps: [
        {
          title: "Interview",
          flow: { src: "/flows/cara-empathize.html?v=3", w: 1000, h: 538 },
          image: "/projects/cara/empathy-map.jpg",
          alt: "Empathy map of what young caregivers say, think, do, and feel",
          paragraphs: [
            "We spoke with people who had cared for a grandmother with dementia and a father after a stroke, some of them since they were children, and with nurses who train families before discharge.",
            "Their answers went onto an empathy map. One line kept coming back in different words. “The nurses gave me instructions, but I'm still worried I'm doing it wrong every day.”",
          ],
        },
        {
          title: "Synthesize",
          flow: { src: "/flows/cara-persona.html?v=3", w: 1000, h: 566 },
          image: "/projects/cara/persona.jpg",
          alt: "Persona of M. Iwan Jusuf, a 20-year-old caregiver",
          paragraphs: [
            "From the interviews we drew Iwan, a 20-year-old computer science student whose mother has just come home after a stroke. He shares her care with his younger sister, “running on empty, but driven by love.”",
            "His pain points became our brief. He tracks everything on a notepad that takes time to read, argues with his sister over shifts, and isn't sure he is caring for his mother the right way.",
          ],
        },
        {
          title: "Design & Build",
          flow: { src: "/flows/cara-build.html?v=3", w: 1000, h: 612 },
          image: "/projects/cara/screens.jpg",
          alt: "CARA hi-fi screens beside the SwiftUI code that builds each part",
          paragraphs: [
            "I designed the screens on Apple's own components and patterns, so the developers on our team could build them directly in SwiftUI with very little translation between design and code.",
            "Here each part of my design sits next to the code that builds it, taken from our team's repository. Even the custom progress ring grows with the text size a person sets on their iPhone.",
          ],
        },
      ],
    },

    calls: {
      title: ["Designing Around", "the Caregiver"],
      items: [
        {
          title: "Showing when care is needed",
          paragraphs: [
            "Care after a stroke follows the clock, with medication after meals, vitals in the morning, and exercises before bed. So the home screen is a day of routines rather than a long to-do list.",
            <>Each routine carries its <strong>best time</strong> and a ring that fills as tasks are done. A glance tells the caregiver what is due now, and just as importantly, <strong>when they are free</strong> to study, work, or rest.</>,
          ],
          proto: { src: "/flows/cara-call-routine.html?v=3", w: 360, h: 712 },
          reason: <>One user story guided this decision. “I want to know when I am not needed, so that I can manage my personal schedule.”</>,
        },
        {
          title: "A handover that lives in the routine",
          paragraphs: [
            "Caregivers told us they hand over by talking at the door, explaining what happened and what still needs to be done. When that conversation is rushed, things get missed, and siblings end up arguing over who did what.",
            <>So every routine keeps its own record. Finished tasks show <strong>the time they were done</strong>, and a <strong>notes tab</strong> holds what happened during the shift. The latest note also appears on the home screen, so the next person sees it first.</>,
          ],
          proto: { src: "/flows/cara-call-notes.html?v=3", w: 360, h: 712 },
        },
        {
          title: "Guides for the tasks people fear",
          paragraphs: [
            "Nurses said first-time caregivers are most afraid of the medical tasks. Families learn them once before discharge and then have to repeat them alone at home.",
            <>Every task in CARA links to a <strong>step-by-step guide</strong> written in plain language, with an illustration of the movement and a short note on why it matters. The same guides can be browsed and searched in the Learn tab.</>,
          ],
          proto: { src: "/flows/cara-call-guide.html?v=3", w: 360, h: 712 },
        },
        {
          title: "Building on what iOS already knows",
          paragraphs: [
            "As the designer on a team that would build in SwiftUI, I designed with Apple's own components wherever they fit, including the large title, the Liquid Glass toolbar and tab bar, the segmented control, and the system pickers. Caregivers already know how these behave, so there is less to learn at a moment when they have enough to learn already.",
            "I kept custom design for the parts caregiving needed, such as the routine ring, the vitals card, and the time on every finished task.",
          ],
          flow: { src: "/flows/cara-native.html?v=3", w: 1000, h: 630, interactive: true },
          reason: <>Working this way also meant the text follows the size each person sets on their iPhone, and the team could build my screens with <strong>standard SwiftUI views</strong> instead of recreating them from scratch.</>,
        },
      ],
    },

    outcomes: [
      { from: "Notes on paper that take time to read", title: "Routines, tasks, and vitals in one place" },
      { from: "Handing over a shift from memory", title: "Notes and times that carry over" },
      { from: "Learning care tasks by guessing", title: "Plain-language guides for every task" },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          icon: "team",
          lead: "Listen to both sides of care.",
          text: "Caregivers told us how it felt, and nurses told us what tends to go wrong. We needed both to know what to design.",
        },
        {
          icon: "system",
          lead: "Lean on the platform.",
          text: "Native components gave caregivers something familiar and gave the team something they could build quickly, which left room to design the parts that were truly about care.",
        },
        {
          icon: "pattern",
          lead: "Design for reduced burden.",
          text: "The goal was never to help caregivers manage more things, but to help them feel more in control.",
        },
      ],
    },
  },

  {
    id: "pama",
    name: "SAP Filling System",

    hero: {
      eyebrow: "INTERNSHIP PROJECT • ENTERPRISE UX",
      title: ["SAP", "Filling System"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "Enterprise Web Application" },
      ],
      tools: ["Figma"],
      cover: sapCover,
      coverAlt: "PAMA SAP Filling System",
      note: "states matter ♡",
    },

    story: {
      paragraphs: [
        "PAMA's SAP Filling System supports processes around borrowing and returning filling items, as well as warehouse management.",
      ],
      sideLabel: "my contribution ↓",
      side: [
        "My focus was translating these operational processes into clear approval flows and understandable system states for back-office users.",
      ],
    },

    challenge: {
      title: ["Making Operational", "States Clear"],
      subtitle: "The design challenge!",
      paragraphs: [
        "How can complex operational states be communicated clearly so users know what action is required and what is happening within the system?",
      ],
      tags: ["Borrowing", "Returning", "Approval", "Warehouse Management"],
    },

    process: {
      method: ["Understand", "Structure", "Design", "Refine"],
      wide: true,
      steps: [
        {
          title: "Understand & Structure",
          flow: { src: "/flows/pama-structure.html?v=3", w: 1000, h: 366 },
          alt: "Status map of a document and a borrow request in PAMA",
          paragraphs: [
            "I started in meetings with the project's PM, walking through how documents are filed, sent to the warehouse, placed on a rack, and borrowed and returned.",
            "Then I broke the process down into the things the system has to track, which are documents, borrow requests, and rack positions, and mapped the statuses each one moves through. That map became the backbone of every screen, so each status in the interface has one clear meaning and one next step.",
          ],
        },
        {
          title: "Design & Refine",
          flow: { src: "/flows/pama-refine.html?v=4", w: 1000, h: 500, interactive: true },
          alt: "The first draft of All Document, two review notes, and the final list with a filing status on every row",
          paragraphs: [
            "My first draft listed every document with its package and rack, and borrowed its statuses from the invoice payment flow. Two review notes reshaped it.",
            "Documents waiting to be filed moved into their own Pending Task list, and the status started following the filing process from the headcounter's approval. The final list shows that status on every row, in the same badges used across every page.",
          ],
        },
      ],
    },

    calls: {
      title: ["The Calls", "Worth Talking About"],
      items: [
        {
          title: "One status, one next action",
          paragraphs: [
            "Borrowing a document passes through several hands, so the first question on every screen is where a request stands and what should happen next.",
          ],
          rows: [
            {
              title: "Where every request stands",
              paragraphs: [
                <>In the request list, every borrow request carries <strong>a single status</strong>, so admins can scan the whole queue without opening each request.</>,
              ],
              src: "/projects/pama/approval-list.jpg",
              frame: true,
              mark: { left: 87.6, top: 24.6, width: 9.8, height: 27.6, label: "Status at a glance" },
              alt: "Borrow request list with a status on every row",
              caption: "Requests in the queue, each with its current status",
            },
            {
              title: "The status beside its actions",
              paragraphs: [
                <>Inside a request, the current status and the time it changed sit at the top, next to <strong>only the actions that fit that status</strong>. A request waiting for approval offers Approve and Reject, while a closed one offers Receive Document instead.</>,
              ],
              src: "/projects/pama/approval-detail.jpg",
              frame: true,
              mark: { left: 19.9, top: 10.9, width: 78.6, height: 34, label: "Status and next action, together" },
              alt: "Request detail with the current status and the Approve and Reject buttons",
              caption: "A request waiting for approval, with its two possible actions",
            },
          ],
          steps: [
            { title: "Waiting Approval", text: "The request is waiting for an approver." },
            { title: "Waiting Receive", text: "Approved, and waiting for the documents to be handed over." },
            { title: "Open", text: "The documents are out on loan." },
            { title: "Close", text: "The documents are back and the loan is closed." },
          ],
          intent: {
            label: "DESIGN INTENT",
            text: "Make status and next actions immediately understandable.",
          },
        },
        {
          title: "Approving document by document",
          paragraphs: [
            "A single request can hold several documents, and an approver may not accept all of them. Treating the request as all-or-nothing would force them to reject everything over one wrong document.",
          ],
          rows: [
            {
              title: "Decide on each, or on many",
              paragraphs: [
                <>Every document in the request has its own <strong>review, approve, and reject</strong> actions. Selecting several brings up Approve and Reject for <strong>the whole selection</strong>, with a count of how many are picked.</>,
              ],
              src: "/projects/pama/approval-bulk.jpg",
              frame: true,
              mark: { left: 21.2, top: 70.3, width: 75, height: 24, label: "Approve or reject several at once" },
              alt: "Document list inside a request with two documents selected and bulk Approve and Reject",
              caption: "Two documents selected, ready to approve together",
            },
          ],
          intent: {
            label: "DESIGN INTENT",
            text: "Let approvers move quickly without losing control over each document.",
          },
        },
        {
          title: "Representing warehouse position states",
          paragraphs: [
            "For the warehouse, admins needed to know where there was room before placing a package, without walking the racks.",
          ],
          rows: [
            {
              title: "Every rack at a glance",
              paragraphs: [
                <>The rack overview lays out each floor and rack slot by slot, with <strong>filled positions in yellow</strong> and empty ones in grey, so free space stands out immediately.</>,
              ],
              src: "/projects/pama/racks.jpg",
              frame: true,
              alt: "Rack overview with filled slots in yellow and empty slots in grey",
              caption: "Rack overview across two floors",
            },
            {
              title: "Setting up a rack",
              paragraphs: [
                "When a rack is added or changed, its floors, shelves, and slots are set in one form, with a preview of how the positions will be numbered.",
              ],
              src: "/projects/pama/edit-rack.jpg",
              frame: true,
              alt: "Edit rack form with a grid preview of the rack positions",
              caption: "Editing a rack and previewing its positions",
            },
          ],
          steps: [
            { title: "Filled", text: "The position is holding a package." },
            { title: "Empty", text: "The position is free to use." },
          ],
          intent: {
            label: "DESIGN INTENT",
            text: "Help users understand warehouse conditions at a glance.",
          },
        },
      ],
    },

    outcomes: [
      { from: "A borrow and return process that was hard to follow", title: "Approval flows with a clear status at every step" },
      { from: "Rack conditions that had to be checked one by one", title: "Rack positions readable at a glance" },
      { from: "Guessing what should happen next", title: "Every status paired with its next action" },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          icon: "system",
          lead: "States are part of the experience.",
          text: "Enterprise UX often depends on clearly communicating what is happening, not just what information exists.",
        },
        {
          icon: "pattern",
          lead: "Actions need context.",
          text: "Users need to understand both the current state and what action they can take next.",
        },
        {
          icon: "guide",
          lead: "Small UI decisions matter.",
          text: "Small decisions around status, labels, and visual representation can have a large impact in operational systems.",
        },
      ],
    },
  },

  {
    id: "singkron",
    name: "SINGKRON",

    hero: {
      eyebrow: "Academy project • iOS game",
      title: ["Vocal Practice", "Through Play"],
      meta: [
        { label: "ROLE", value: "UI Designer & Illustrator" },
        { label: "TYPE", value: "iOS Game" },
        { label: "TEAM", value: "Team of 5" },
      ],
      tools: ["Figma"],
      cover: "/projects/singkron/cover-3d.jpg",
      coverAlt: "SINGKRON on iPhone, with the technique list, the Straight level, and the summary",
      note: "practice, but make it fun ♡",
      link: { label: "App Store", text: "Get SINGKRON", href: "https://apps.apple.com/id/app/singkron/id6788973277" },
    },

    story: {
      paragraphs: [
        "SINGKRON is an iOS game that turns vocal exercises into small, silly scenes. You pick a technique, sing the target notes into the microphone, and the scene reacts to how you sing them.",
      ],
      sideLabel: "the idea ↓",
      side: [
        <>Traditional vocal exercises are <strong>repetitive</strong>, and beginners practicing alone rarely know whether they are doing it right, so many of them stop.</>,
        <>We wanted the exercise itself to be the game. A scene only reacts when the singer hits <strong>both the right note and the right technique</strong>, so practising well is the only way to win.</>,
      ],
    },

    challenge: {
      title: ["Making Practice", "Worth Repeating"],
      subtitle: "Scales get boring fast!",
      paragraphs: [
        "Learning straight tone, vibrato, or belt means holding the same few notes again and again. Without a teacher in the room, there is nothing that tells you a take went well, and nothing that makes you want another one.",
        "So we asked ourselves one question. How might we make each repetition feel like a small win, while still teaching the technique properly?",
      ],
      tags: ["Repetitive drills", "Practising alone", "Knowing if it was right"],
    },

    process: {
      method: ["Define", "Design", "Illustrate"],
      wide: true,
      steps: [
        {
          title: "Define the loop",
          flow: { src: "/flows/singkron-loop.html?v=3", w: 1000, h: 520 },
          alt: "The core loop on the real screens: choose a technique, choose a level, sing, read the summary",
          paragraphs: [
            "As a team we wrote a game design document that pinned down one loop for every technique. Choose a technique, start at Level 1, sing the target notes while the scene reacts, then read a summary and move on to a harder level.",
          ],
        },
        {
          title: "Design the interface",
          image: "/projects/singkron/screens.jpg",
          alt: "SINGKRON screens: splash, home, technique list, level list, and settings",
          paragraphs: [
            "I designed the app around a pixel-art look, with chunky buttons, a dotted paper background, and a pixel typeface, so even the menus feel like part of the game.",
            "Each technique got its own colour, blue for Straight, pink for Vibrato, and orange for Belt, so a singer always knows which exercise they are in.",
          ],
        },
        {
          title: "Illustrate the levels",
          image: "/projects/singkron/illustrations.jpg",
          alt: "Rhea's pixel-art scenes: the surfer losing balance and riding, and the waxing leg in three stages",
          paragraphs: [
            "I drew the scenes for the Straight and Belt levels, each in more than one state. In the app they play as Lottie animations, and the game switches between them depending on how you sing.",
          ],
        },
      ],
    },

    calls: {
      title: ["Scenes That", "Listen Back"],
      items: [
        {
          title: "Straight, a surfer who needs a steady voice",
          paragraphs: [
            "Straight tone is about holding a note without wobbling, so I gave it a surfer. While your voice is off, he loses his balance. The moment you land the note and hold it, he rides the wave.",
            <>Each note has to be held in tune for a couple of seconds before it counts. The bar at the bottom fills as you hold, so the <strong>steadiness itself</strong> becomes the thing you are playing for.</>,
          ],
          proto: { src: "/flows/singkron-straight.html?v=3", w: 360, h: 712 },
          reason: <>The scene reacts in the moment, so singers feel the difference between a wobbly note and a steady one <strong>before</strong> any score tells them.</>,
        },
        {
          title: "Belt, a waxing scene for a powerful note",
          paragraphs: [
            "Belting is loud and a little dramatic, so the scene had to be too. Every note you belt pulls the wax strip further off a hairy leg, with an “Ouchh, it hurts!!!” at the top of the screen.",
            <>The leg changes in <strong>three stages</strong>, one for each note, so progress through the level is something you can see as well as hear.</>,
          ],
          proto: { src: "/flows/singkron-belt.html?v=3", w: 360, h: 712 },
        },
        {
          title: "A summary that explains the take",
          paragraphs: [
            "After a level, the app shows the score and how many target notes were hit, then what the model heard. It splits the take into straight, vibrato, and belt, and names the technique you sang most.",
            <>That last part matters for learning. A singer aiming for straight tone who sees <strong>vibrato creeping in</strong> knows exactly what to work on next.</>,
          ],
          proto: { src: "/flows/singkron-summary.html?v=3", w: 360, h: 712 },
        },
      ],
    },

    outcomes: [
      { from: "Repeating scales with no reason to", title: "Short levels with a scene to win" },
      { from: "Guessing whether a take was right", title: "A scene that only reacts to the right note and technique" },
      { from: "Practising without direction", title: "A summary that names the technique you sang" },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          icon: "pattern",
          lead: "Let the joke carry the lesson.",
          text: "A surfer and a waxing strip are silly, but each one was picked because it behaves like the technique, steady for straight and forceful for belt.",
        },
        {
          icon: "system",
          lead: "Draw every state, not just the hero shot.",
          text: "A scene that listens needs a picture for each moment, losing balance and riding, a full strip and a pulled one, so the game always has something to show.",
        },
        {
          icon: "team",
          lead: "Write the loop down first.",
          text: "Agreeing on one core loop in the design document kept three different scenes feeling like one game.",
        },
      ],
    },
  },

  {
    id: "bmkg",
    name: "Info BMKG",

    hero: {
      eyebrow: "Redesign concept • Mobile app",
      title: ["Info BMKG", "Redesign"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "Mobile app redesign" },
        { label: "YEAR", value: "2024" },
      ],
      tools: ["Figma", "Maze"],
      cover: "/projects/bmkg/cover.jpg?v=3",
      coverAlt: "The redesigned Info BMKG on iPhone: Glosarium, Beranda, and Gempabumi",
      note: "same information, less noise ♡",
    },

    story: {
      paragraphs: [
        "Info BMKG is the app many Indonesians open to check the weather and earthquake reports. This is my redesign concept for it, worked through the design thinking process from user reviews to a usability test.",
      ],
      sideLabel: "the idea ↓",
      side: [
        <>People rely on the app, but reviews and interviews kept describing it as <strong>too colourful, too crowded, and hard to read</strong>, especially the earthquake map.</>,
        <>I kept every piece of information the app already offers and focused on how it is <strong>grouped, ordered, and coloured</strong>, so the important part is the first thing you see.</>,
      ],
    },

    challenge: {
      title: ["Too Much", "at Once"],
      subtitle: "Busy screens for urgent information",
      paragraphs: [
        "When an earthquake hits, people open the app to find out how strong it was and where. A screen full of colours, animations, and ungrouped content slows that moment down.",
        "Some alerts also could not be switched off, so people got notifications they had not asked for.",
      ],
      tags: ["Too colourful", "Crowded screens", "Unreadable map", "Unwanted alerts"],
    },

    process: {
      method: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      wide: true,
      steps: [
        {
          title: "Listen to people who use it",
          flow: { src: "/flows/bmkg-listen.html?v=3", w: 1000, h: 520 },
          alt: "Five Play Store reviews and three interviews, with each main complaint highlighted",
          paragraphs: [
            "I started with Play Store reviews, then interviewed three people about which features they rely on, what works, and what doesn’t. The same complaints kept coming back: too many colours, too much on one screen, and a map that is hard to read.",
          ],
        },
        {
          title: "Turn complaints into questions",
          flow: { src: "/flows/bmkg-define.html?v=3", w: 1000, h: 520 },
          alt: "Eight pain points sorted on an affinity map, then turned into two How Might We questions",
          paragraphs: [
            "I wrote down eight pain points and sorted them on an affinity map. Seven were about design and content, and one was about features, the alerts people could not control.",
            "That gave me two How Might We questions: how might we make the app comfortable to look at, and how might we let people choose which notifications they get?",
          ],
        },
        {
          title: "Restructure the app",
          flow: { src: "/flows/bmkg-ia.html?v=3", w: 1000, h: 520 },
          alt: "Information architecture with four tabs: Beranda, Cuaca, Gempabumi, and Iklim",
          paragraphs: [
            "In a solution map I matched each problem to a fix, then set the structure in four tabs. Home carries what people check most, and Weather, Earthquake, and Climate each hold their own details.",
          ],
        },
        {
          title: "Sketch, then wireframe",
          image: "/projects/bmkg/sketch.jpg",
          alt: "Crazy 8 sketches of the home screen next to low-fidelity wireframes of Iklim, Beranda, and Cuaca",
          paragraphs: [
            "Crazy 8 sketches let me try several home layouts quickly. The one I kept became the low-fidelity wireframes, with a weather card on top and the latest earthquake below it.",
          ],
        },
        {
          title: "Set a quieter system",
          image: "/projects/bmkg/system.jpg",
          alt: "Design system: primary blue #0033CC, secondary green #019900, Poppins type scale, and buttons",
          paragraphs: [
            "To answer the “too colourful” complaint, the palette shrank to BMKG’s own blue and green on white, with Poppins and a fixed type scale so every screen reads the same way.",
          ],
        },
      ],
    },

    calls: {
      title: ["Calmer Screens,", "Clearer Answers"],
      items: [
        {
          title: "A home screen with only what you check most",
          paragraphs: [
            "The new home holds the two things people open the app for: the weather where they are, and the latest earthquake. Everything else moved to its own tab.",
            <>Both sit in cards of the <strong>same style</strong>, so they read as one group (the Law of Similarity) instead of competing for attention.</>,
          ],
          proto: { src: "/flows/bmkg-screen.html?s=beranda&v=3", w: 360, h: 712 },
          reason: <>Putting the most-checked content first means people get their answer <strong>without scrolling</strong>.</>,
        },
        {
          title: "An earthquake page you can read at a glance",
          paragraphs: [
            "Tabs along the top split earthquakes into latest, above magnitude 5, felt, real-time, and tsunami. The map got a clear marker and larger labels, answering the review about text too small to read.",
            <>Magnitude, depth, and location sit in three boxes, and “I felt it too” is a <strong>full-width button</strong>, a target that is easy to hit in a hurry (Fitts’s Law).</>,
          ],
          proto: { src: "/flows/bmkg-screen.html?s=gempa&v=3", w: 360, h: 712 },
        },
        {
          title: "A glossary for the jargon",
          paragraphs: [
            "Terms like magnitude or UV index aren’t obvious to everyone, so I added a Glosarium, reachable from a floating button on every tab.",
            <>It is a plain list that works like lists in other apps (Jakob’s Law), so there is <strong>nothing new to learn</strong> before finding a term.</>,
          ],
          proto: { src: "/flows/bmkg-screen.html?s=glosarium&v=3", w: 360, h: 712 },
        },
        {
          title: "Tested with five people",
          paragraphs: [
            "I ran the prototype in Maze and asked five people to fill in the System Usability Scale questionnaire afterwards.",
          ],
          metrics: [
            { label: "Average SUS score", value: "90" },
            { label: "Participants", value: "5" },
            { label: "Maze usability score", value: "100" },
          ],
        },
      ],
    },

    outcomes: [
      { from: "Too colourful and tiring to look at", title: "Two brand colours on white" },
      { from: "A crowded home with ungrouped content", title: "A home with the two things people check most" },
      { from: "Map labels too small to read", title: "A clear marker and larger labels" },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          icon: "guide",
          lead: "Reviews are free research.",
          text: "Play Store reviews named the same problems my interviews did, before I had talked to anyone.",
        },
        {
          icon: "pattern",
          lead: "Calm is a layout decision.",
          text: "Nothing was removed from the app. Grouping and ordering the content did most of the work.",
        },
        {
          icon: "test",
          lead: "Test even a concept.",
          text: "A short SUS test with five people showed whether the calmer screens were also easier to use.",
        },
      ],
    },
  },
  {
    id: "openapp",
    name: "Open App Experience",

    hero: {
      eyebrow: "Undergraduate thesis • UX research",
      title: ["Open App Experience", "in M-Banking"],
      meta: [
        { label: "ROLE", value: "Researcher" },
        { label: "TYPE", value: "Undergraduate thesis, quantitative UX research" },
        { label: "YEAR", value: "2025" },
      ],
      tools: ["Google Forms", "PLS-SEM"],
      cover: "/projects/openapp/cover.jpg?v=13",
      coverAlt: "Charts from the thesis: how respondents rated each factor, and the paths that shaped their attitude, with security strongest",
      note: "security first, usefulness later ♡",
    },

    story: {
      paragraphs: [
        "Some Indonesian m-banking apps now let people look around before they create an account. My thesis at Universitas Brawijaya asked whether this open app experience makes Gen Z more willing to use m-banking, and what they look for in that first visit.",
      ],
      sideLabel: "the idea ↓",
      side: [
        <>Internet use in Indonesia keeps rising (79.5%), yet m-banking transaction volume <strong>fell over two years</strong> (CELIOS, 2024). Getting people past the first visit matters.</>,
        <>I tested which first impressions, <strong>usefulness, ease of use, trust, or security</strong>, actually move people toward using the app.</>,
      ],
    },

    challenge: {
      title: ["The First Visit", "Before an Account"],
      subtitle: "A first encounter with no commitment",
      paragraphs: [
        "Usually you register, get a password from the bank, and log in before you see anything. An open app flips that: the home screen comes first, and sign-up is offered, not forced.",
        "That should lower the effort of a first look, but nobody had measured what makes that look turn into an intention to use the app.",
      ],
      tags: ["Fintech", "Onboarding", "Gen Z", "Trust and security"],
    },

    process: {
      method: ["Problem", "Literature", "Model", "Instrument", "Survey", "Analysis"],
      wide: true,
      steps: [
        {
          title: "Compare the two first screens",
          flow: { src: "/flows/openapp-compare.html?v=5", w: 1000, h: 520 },
          alt: "OCTO Mobile, an open app, next to BRImo, with the parts of each first screen highlighted",
          paragraphs: [
            "I compared OCTO Mobile, which opens straight to its features, with BRImo, which shows a promo, a fast menu and a login. Showing the core of the app first is progressive disclosure (Nielsen, 2006), and offering sign-up instead of forcing it is choice architecture (Thaler & Sunstein, 2008).",
          ],
        },
        {
          title: "Build a model from TAM",
          flow: { src: "/flows/openapp-model.html?v=5", w: 1000, h: 520 },
          alt: "The research model: usefulness, ease of use, trust and security shape attitude, and attitude shapes intention to use",
          paragraphs: [
            "The Technology Acceptance Model is the most used theory for fintech adoption. I extended it with trust and security, since data leaks are one of the biggest worries in digital banking.",
            "That gave nine hypotheses: four factors affecting attitude (H1–H4), attitude affecting intention to use (H5), and attitude mediating each factor’s effect on intention (H6–H9).",
          ],
        },
        {
          title: "Pilot, then survey",
          flow: { src: "/flows/openapp-survey.html?v=5", w: 1000, h: 520 },
          alt: "24 questionnaire items, a 35-person pilot, 126 survey responses, then PLS-SEM analysis",
          paragraphs: [
            "I wrote four statements per variable and showed both kinds of first screen in the form. A pilot with 35 people confirmed the items were valid and reliable before the real survey went out on social media.",
            "126 Gen Z students who use m-banking answered, three times the minimum the model needed.",
          ],
        },
        {
          title: "Read the scores",
          flow: { src: "/flows/openapp-scores.html?v=5", w: 1000, h: 520 },
          alt: "Score per variable with the grand mean of 79.4%: security lowest at 74.3%, and intention to use below attitude",
          paragraphs: [
            "Ease of use (84.7%) and usefulness (83.7%) scored highest. The most crucial finding was security, the lowest at 74.3%. Attitude was positive (81.1%), but it was not fully reflected in intention to use (71.8%).",
          ],
        },
      ],
    },

    calls: {
      title: ["What Gen Z", "Looks for First"],
      items: [
        {
          title: "Security decides the first impression",
          paragraphs: [
            <>Every hypothesis was supported, but not equally. Security had the strongest effect on attitude (<strong>0.497</strong>), more than twice usefulness, ease of use or trust.</>,
            "Keeping account details behind the login gave people a sense of safety while they explored. Security is not only a technical feature here, it is the condition for continuing at all.",
          ],
          flow: { src: "/flows/openapp-paths.html?v=5", w: 1000, h: 520 },
        },
        {
          title: "The model explains most of the choice",
          paragraphs: [
            "The four factors explain 71.8% of attitude, and attitude alone explains 60.1% of intention to use. How people feel after the first look is the strongest link in the model.",
          ],
          metrics: [
            { label: "Respondents", value: "126" },
            { label: "Hypotheses supported", value: "9 / 9" },
            { label: "Attitude → intention", value: "0.775" },
          ],
        },
        {
          title: "Usefulness comes later",
          paragraphs: [
            <>Usefulness had the smallest effect (<strong>0.191</strong>). On a first visit, people don’t weigh what the app can do for them yet. They first check that it feels safe, easy and trustworthy.</>,
          ],
          reasonTitle: "Why it matters",
          reason: <>Leading onboarding with a long feature tour misses what new users are actually checking. <strong>Trust signals belong on the first screen.</strong></>,
        },
        {
          title: "What I’d tell a product team",
          paragraphs: [
            "From the thesis recommendations, for anyone designing a pre-sign-up experience:",
          ],
          steps: [
            { title: "Show security early", text: "Make it visible what stays locked until you log in, and why." },
            { title: "Be transparent before login", text: "Clear, consistent feature information is a trust signal, not just good manners." },
            { title: "Disclose progressively", text: "Lead with the core of the app so a new user grasps its value without effort." },
          ],
        },
      ],
    },

    outcomes: [
      { from: "Usefulness assumed to sell the app", title: "Security shapes the first impression most" },
      { from: "A first visit seen as a preview", title: "A first visit that decides adoption" },
      { from: "Sign-up as the first step", title: "Explore first, with trust signals up front" },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          icon: "test",
          lead: "Numbers can surprise you.",
          text: "Usefulness sits at the core of TAM, yet in this context security led by a wide margin.",
        },
        {
          icon: "pattern",
          lead: "Liking is not using.",
          text: "Attitude scored higher than intention, so a good first impression still has to be turned into action.",
        },
        {
          icon: "guide",
          lead: "Research needs a next step.",
          text: "The study measured intention, not real use. Testing actual sign-ups would be the next thing to learn.",
        },
      ],
    },
  },
]

export function getCaseStudy(id) {
  const index = caseStudies.findIndex((study) => study.id === id)

  return {
    study: caseStudies[index],
    next: caseStudies[(index + 1) % caseStudies.length],
  }
}
