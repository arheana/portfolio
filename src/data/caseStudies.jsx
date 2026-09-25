// Content for each project page, rendered by components/CaseStudy.jsx.
// Order here is the "next project" order (the last one wraps to the first):
// the four selected projects as on the home page, then Singkron.

import payrollCover from "../design/payroll-cover.png"
import payrollProcess1 from "../design/payroll-process1.png"
import payrollProcess2 from "../design/payroll-process-2.png"
import payrollProcess3 from "../design/payroll-process-3.png"
import payrollDecisionBefore from "../design/payroll-decision-before.png"
import payrollDecisionAfter from "../design/payroll-decision-after.png"
import studeafCover from "../design/dribbble-cover.png"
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
      title: ["Payroll", "Management System"],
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
        "To design and iterate multiple modules while collaborating with Project Managers, QA, Frontend Developers, database designers, other UI/UX Designers, and clients.",
      ],
    },

    challenge: {
      title: ["Where It Got", "Complicated"],
      subtitle: "Designing for complexity!",
      paragraphs: [
        "The system consisted of multiple interconnected modules, each with different requirements while still needing to feel like one cohesive product.",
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
      steps: [
        {
          title: "Understand",
          image: payrollProcess1,
          alt: "System and database references",
          caption: "understand the system before the screen.",
          paragraphs: [
            "I reviewed project requirements, system blueprints, database structures, and existing information to understand how the different modules and data were connected.",
          ],
        },
        {
          title: "Structure",
          image: payrollProcess2,
          alt: "Information architecture and wireframes",
          paragraphs: [
            "I translated requirements into user flows, wireframes, page hierarchies, and information structures.",
            "One focus was organizing related information so users could scan and understand it more easily.",
          ],
        },
        {
          title: "Design & Iterate",
          image: payrollProcess3,
          alt: "High fidelity payroll interface",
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
          split: {
            problem: [
              <>
                Overtime pay is configured <strong>at the company level</strong>,
                where each company defines the calculation method and the{" "}
                <strong>multiplier applied per phase</strong>. But in the
                overtime management page, admins{" "}
                <mark className="pink">only saw the final total</mark> with no
                visibility into how that number was formed.
              </>,
              <>
                To verify accuracy or resolve discrepancies, they had to{" "}
                <mark className="pink">navigate back to the configuration
                page</mark>, find the relevant setup, and mentally map it
                against the employee's data.
              </>,
            ],
            solution: [
              <>
                I brought the{" "}
                <mark>per phase breakdown of duration, multiplier, and
                nominal</mark>{" "}
                directly into each employee's overtime detail. The configuration
                logic and the employee data now speak to each other{" "}
                <strong>in one place</strong>, removing the need to context
                switch between two pages to piece the full picture together.
              </>,
            ],
          },
          shots: [
            {
              src: payrollDecisionBefore,
              alt: "Overtime configuration page with the multiplier set per phase",
              caption: "Before — the phase logic lived in configuration",
              text: "Multipliers per phase were only visible on the company's overtime configuration page.",
            },
            {
              src: payrollDecisionAfter,
              alt: "Employee overtime detail with a per phase breakdown",
              caption: "After — the breakdown sits with the employee",
              text: "Each overtime entry expands into its phases, showing duration, multiplier, and nominal.",
            },
          ],
          intent: {
            label: "WHY",
            text: "Let admins see how every overtime total was formed right where they check it, without jumping between pages.",
          },
        },
        {
          title: "Not just one screen, but one system",
          paragraphs: [
            "Rather than designing individual screens in isolation, I worked across multiple modules while maintaining consistent patterns for forms, tables, navigation, data presentation, actions, system states, and approval interactions.",
          ],
          steps: [
            { title: "Forms" },
            { title: "Tables" },
            { title: "Navigation" },
            { title: "System States" },
            { title: "Approval" },
          ],
        },
        {
          title: "Key screens",
          mockups: true,
          shots: [
            {
              src: payrollDetailState,
              caption: "Detail view",
              text: "Records laid out in a two-column table, so related values can be read side by side.",
            },
            {
              src: payrollAddState,
              caption: "Add form",
              text: "Fields grouped in pairs with required markers; Save stays disabled until the form is complete.",
            },
            {
              src: payrollEditState,
              caption: "Edit form",
              text: "Existing values come prefilled, and nested rows like job families can be added or edited inline.",
            },
            {
              src: payrollDeleteState,
              caption: "Delete confirmation",
              text: "A confirmation dialog warns that deleting is permanent before anything is removed.",
            },
            {
              src: payrollEmptyState,
              caption: "Empty state",
              text: "An empty table says there's no data yet instead of looking broken, with the upload action still at hand.",
            },
            {
              src: payrollUploadState,
              caption: "Upload",
              text: "A modal for uploading deductions in bulk, with the company and period set before the file is added.",
            },
            {
              video: payrollSyncState,
              caption: "Data sync",
              text: "One click on Sync pulls master data from the source system; the table shows a processing state while it runs, and the last sync time stays in view.",
            },
          ],
        },
      ],
    },

    outcomes: [
      {
        title: "Clearer information hierarchy",
        text: "Related information was organized into clearer sections and layouts.",
      },
      {
        title: "More consistent patterns",
        text: "Common interaction patterns were maintained across modules and states.",
      },
      {
        title: "A more cohesive experience",
        text: "Complex payroll requirements were translated into a more structured enterprise experience.",
      },
    ],

    reflection: {
      heading: ["What I'd do", "differently"],
      paragraphs: [
        "This experience reinforced the value of continuous UX validation. With requirements evolving throughout the project, I would introduce earlier and more frequent validation of workflows and information architecture to surface changes sooner and reduce unnecessary iterations.",
      ],
      learnings: [
        {
          lead: "Understand the system before the screen.",
          text: "Working with complex payroll data taught me to consider how information is structured before deciding how it should appear in the interface.",
        },
        {
          lead: "Consistency is part of UX.",
          text: "Consistent patterns help users understand new modules without having to relearn the interface.",
        },
        {
          lead: "Design improves through collaboration.",
          text: "Client, QA, and developer feedback often revealed problems that were not visible from the design perspective alone.",
        },
      ],
      note: "Understand the system before the screen.",
    },
  },

  {
    id: "studeaf",
    name: "STUDEAF",

    hero: {
      eyebrow: "ACADEMY PROJECT • MOBILE",
      title: ["STUDEAF", "Inclusive Learning"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "Mobile Application" },
        { label: "TEAM", value: "Kuda Baik" },
      ],
      tools: ["Figma"],
      cover: studeafCover,
      screen: true,
      coverAlt: "STUDEAF mobile application",
      note: "designing for everyone ♡",
    },

    story: {
      paragraphs: [
        "Designing an accessible learning platform that helps Deaf students access spoken information through real-time captions and Indonesian Sign Language visualization.",
      ],
      sideLabel: "what we found ↓",
      side: [
        "Through research with Deaf students at Universitas Brawijaya and the Akar Tuli Malang community, we found that communication and understanding learning materials were recurring challenges.",
        "Existing reliance on sign language interpreters can also be limited by availability and cost, creating a need for a more accessible way to support independent learning.",
      ],
    },

    challenge: {
      title: ["Making Learning", "More Accessible"],
      subtitle: "Designing for access!",
      paragraphs: [
        "Deaf students can face barriers when accessing spoken information in educational environments.",
        "How might we create a learning experience that allows Deaf students to access spoken educational content more independently?",
      ],
      tags: ["Communication", "Learning Materials", "Interpreter Availability", "Cost"],
    },

    process: {
      method: ["Empathize", "Define", "Ideate", "Prototype", "Test"],
      steps: [
        {
          title: "Research & Empathize",
          image: "/projects/studeaf/research.jpg",
          alt: "STUDEAF research process",
          paragraphs: [
            "We started by understanding the experiences and needs of Deaf students through descriptive research, interviews, and questionnaires.",
            "The findings were synthesized through empathy maps, affinity mapping, and customer journey maps to identify key pain points.",
          ],
        },
        {
          title: "Define & Ideate",
          image: "/projects/studeaf/insights.jpg",
          alt: "STUDEAF research insights",
          caption: "from lived experience to product direction.",
          paragraphs: [
            "We translated the research findings into key problems, explored possible solutions, and identified the core features needed to support learning.",
          ],
        },
        {
          title: "Prototype",
          image: "/projects/studeaf/prototype.jpg",
          alt: "STUDEAF wireframes and prototype",
          paragraphs: [
            "We mapped the core user flows and translated them into a mobile prototype, focusing on how spoken information could be represented visually.",
          ],
          chips: ["Speech", "Caption", "Sign", "Summary", "Forum", "JBI"],
        },
      ],
    },

    calls: {
      title: ["The Ideas Behind", "the Experience"],
      items: [
        {
          title: "Making spoken information visual",
          paragraphs: [
            <>
              The core experience combines{" "}
              <strong>real-time speech-to-text</strong> with{" "}
              <strong>3D Indonesian Sign Language visualization</strong>,
              allowing users to access spoken information through both
              captions and visual sign language.
            </>,
          ],
          flow: true,
          steps: [
            { title: "Speech" },
            { title: "Auto Caption" },
            { title: "3D Sign Visualization", joiner: "+" },
          ],
          shots: [
            {
              src: "/projects/studeaf/translation.jpg",
              alt: "STUDEAF real-time translation experience",
              caption: "Real-time caption + sign language",
            },
          ],
        },
        {
          title: "Building an ecosystem, not just a translator",
          paragraphs: [
            <>
              STUDEAF was designed beyond real-time translation. We connected
              learning support through <strong>AI-generated summaries,</strong>{" "}
              an <strong>inclusive forum,</strong> and{" "}
              <strong>JBI services,</strong> creating a more complete learning
              ecosystem in one application.
            </>,
          ],
          shots: [
            { src: "/projects/studeaf/translation.jpg", alt: "AI Translation feature", caption: "AI Translation" },
            { src: "/projects/studeaf/summary.jpg", alt: "AI Summary feature", caption: "Summary" },
            { src: "/projects/studeaf/forum.jpg", alt: "STUDEAF forum", caption: "Forum" },
            { src: "/projects/studeaf/jbi.jpg", alt: "JBI service", caption: "JBI Service" },
          ],
        },
        {
          title: "Testing what we assumed",
          paragraphs: [
            "Accessibility is not only about visibility. We conducted usability testing with five Deaf users through Maze, followed by interviews to understand their experience beyond task completion.",
          ],
          stat: {
            label: "TASK SUCCESS",
            value: "100%",
            text: "All participants were able to complete the defined tasks.",
          },
          intent: {
            label: "THE KEY INSIGHT",
            text: "Users responded positively overall, but some needed time to understand how the application worked.",
            note: "Accessibility is not only about making information visible — users also need clear guidance to understand how an experience works.",
          },
        },
      ],
    },

    outcomes: [
      {
        title: "An inclusive learning ecosystem",
        text: "STUDEAF brought together real-time captioning, sign language visualization, AI summaries, community discussion, and JBI services.",
      },
      {
        title: "Designed around lived experience",
        text: "Research with Deaf students shaped the product direction rather than treating accessibility as an additional feature.",
      },
      {
        title: "Testing revealed more than task success",
        text: "The testing process showed that successful task completion does not necessarily mean an experience is immediately understandable.",
      },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          lead: "Design from lived experience.",
          text: "This project taught me to design from the user's lived experience rather than treating accessibility as an additional feature.",
        },
        {
          lead: "Test assumptions with users.",
          text: "Working directly with Deaf users reinforced the importance of validating assumptions with the people the product is intended to serve.",
        },
        {
          lead: "Visibility isn't enough.",
          text: "An accessible experience also needs clear guidance so users understand how to use the product.",
        },
      ],
      note: "Accessibility is part of the experience, not a layer added afterwards.",
    },
  },

  {
    id: "cara",
    name: "CARA",

    hero: {
      eyebrow: "ACADEMY PROJECT • iOS",
      title: ["CARA", "Supporting Caregivers"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "iOS Application" },
        { label: "TEAM", value: "Group 4" },
      ],
      tools: ["Figma"],
      cover: "/projects/cara/cover.jpg",
      coverAlt: "CARA iOS application",
      note: "care for the caregiver ♡",
    },

    story: {
      paragraphs: [
        "Designing an iOS app to help young caregivers manage caregiving responsibilities while maintaining their own routines, goals, and wellbeing.",
      ],
      sideLabel: "what we found ↓",
      side: [
        "Our research showed that caregivers can feel overwhelmed, exhausted, and unprepared, while also struggling to find reliable information, support, and ways to organize caregiving responsibilities.",
      ],
    },

    challenge: {
      title: ["Supporting the Person", "Behind the Care"],
      subtitle: "Young caregivers juggle a lot!",
      paragraphs: [
        "Young caregivers often have to balance caring for a family member with school, work, relationships, and their own personal goals.",
        "How might we support caregivers without making the app feel like another project-management task on their already busy lives?",
      ],
      tags: ["School", "Work", "Relationships", "Personal Goals"],
    },

    process: {
      method: ["Research", "Synthesize", "Define", "Ideate", "Prototype"],
      steps: [
        {
          title: "Research",
          image: "/projects/cara/research.jpg",
          alt: "CARA research process",
          caption: "start with their stories.",
          paragraphs: [
            "We explored the caregiving experience through interviews and research to understand the responsibilities, emotions, and challenges young caregivers face.",
          ],
        },
        {
          title: "Synthesize & Define",
          image: "/projects/cara/insights.jpg",
          alt: "CARA personas, empathy maps and user journeys",
          paragraphs: [
            "We synthesized our findings into personas, empathy maps, and user journeys to identify patterns across the caregiving experience.",
            "These insights helped us define which problems were worth solving before translating them into features.",
          ],
        },
        {
          title: "Ideate & Prototype",
          image: "/projects/cara/prototype.jpg",
          alt: "CARA ideation and prototype",
          paragraphs: [
            "We explored possible solutions, prioritized features, and translated the selected ideas into user flows and a mobile prototype.",
          ],
          chips: ["User Stories", "Features", "User Flow", "Wireframe", "Prototype"],
        },
      ],
    },

    calls: {
      title: ["Designing Around", "the Caregiver"],
      items: [
        {
          title: "Not just the patient",
          paragraphs: [
            "Instead of treating caregiving as a series of tasks, we focused on helping caregivers maintain a sense of control over their own lives.",
          ],
          quote: {
            label: "USER STORY",
            text: "“I want to know when I am not needed → so that I can manage my personal schedule.”",
          },
          shots: [
            {
              src: "/projects/cara/scheduling.jpg",
              alt: "CARA scheduling experience",
              caption: "Scheduling around the caregiver",
            },
          ],
          intent: {
            label: "THE DESIGN INTENT",
            text: "The goal wasn't simply to create another task manager, but to help caregivers understand when they are needed so they can better manage their personal schedules.",
          },
        },
        {
          title: "Designing beyond the default experience",
          paragraphs: [
            "We also considered accessibility beyond the core caregiving experience, exploring ways the app could accommodate different interaction needs and preferences.",
          ],
          steps: [
            { title: "Captions", text: "Support content with text-based alternatives." },
            { title: "Audio Descriptions", text: "Provide additional spoken context for visual information." },
            { title: "Voice Control", text: "Consider hands-free ways to interact with the experience." },
            { title: "Reduced Motion", text: "Avoid unnecessary motion that may create interaction barriers." },
            { title: "Sufficient Contrast", text: "Maintain readable and distinguishable interface elements." },
            { title: "Don't Rely on Color Alone", text: "Differentiate information through labels, shapes, and other cues." },
          ],
          intent: {
            label: "DESIGN PRINCIPLE",
            text: "Accessibility should shape the interaction, not just the visual layer.",
          },
        },
      ],
    },

    outcomes: [
      {
        title: "Supporting the caregiver",
        text: "CARA evolved into a concept focused on helping caregivers manage their responsibilities without losing sight of their own lives.",
      },
      {
        title: "Beyond task management",
        text: "The product direction focused on reducing burden rather than simply adding another list of caregiving tasks.",
      },
      {
        title: "Accessibility as a design consideration",
        text: "Accessibility was considered across interaction and presentation rather than treated as a separate feature.",
      },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          lead: "Question the assumptions first.",
          text: "This project taught me to question the assumptions behind a problem before designing the solution.",
        },
        {
          lead: "Listen to the story behind the problem.",
          text: "Understanding the caregiver's story helped us move beyond simply adding features.",
        },
        {
          lead: "Design for reduced burden.",
          text: "The goal isn't to help users manage more things, but to help them feel more in control.",
        },
      ],
      note: "Support the caregiver, not just the caregiving.",
    },
  },

  {
    id: "pama",
    name: "SAP Filling System",

    hero: {
      eyebrow: "INTERNSHIP PROJECT • ENTERPRISE UX",
      title: ["PAMA", "SAP Filling System"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "Enterprise Web Application" },
      ],
      tools: ["Figma"],
      cover: sapCover,
      screen: true,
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
      steps: [
        {
          title: "Understand",
          image: "/projects/pama/understand.jpg",
          alt: "PAMA workflow analysis",
          caption: "understand the workflow before designing the screen.",
          paragraphs: [
            "I first reviewed the required workflows and identified the different stages that needed to be represented in the interface.",
          ],
        },
        {
          title: "Structure",
          image: "/projects/pama/structure.jpg",
          alt: "PAMA workflow and system states",
          paragraphs: [
            "I mapped the workflow into approval interactions and system states, focusing on how users would understand the current status of each process.",
          ],
          chips: ["Borrow", "Approval", "Return", "Approval"],
        },
        {
          title: "Design & Refine",
          image: "/projects/pama/design.jpg",
          alt: "PAMA interface design",
          paragraphs: [
            "I translated the mapped workflows into the interface and refined the designs through revisions.",
            "The focus was on making states, actions, and warehouse conditions visually understandable.",
          ],
        },
      ],
    },

    calls: {
      title: ["The Calls", "Worth Talking About"],
      items: [
        {
          title: "Making approval states clear",
          paragraphs: [
            "The borrowing and returning processes required users to understand the current status of a request and the action that needed to be taken.",
          ],
          flow: true,
          steps: [
            { title: "Pending", text: "Request is waiting for action." },
            { title: "Approved", text: "Request has been accepted." },
            { title: "Returned", text: "Item has been returned." },
          ],
          after: [
            "Different states were represented so users could quickly understand where a request currently stood and what action was expected next.",
          ],
          shots: [
            {
              src: "/projects/pama/approval.jpg",
              alt: "PAMA approval workflow",
              caption: "Borrow & return approval flow",
            },
          ],
          intent: {
            label: "DESIGN INTENT",
            text: "Make status and next actions immediately understandable.",
          },
        },
        {
          title: "Representing warehouse position states",
          paragraphs: [
            "For the warehouse management flow, I designed different rack position states so users could distinguish the current condition of each position and understand how inventory was organized.",
          ],
          steps: [
            { title: "Occupied", text: "Position is currently holding an item." },
            { title: "Available", text: "Position is available for use." },
            { title: "Unavailable", text: "Position cannot currently be used." },
          ],
          shots: [
            {
              src: "/projects/pama/warehouse.jpg",
              alt: "PAMA warehouse rack position states",
              caption: "Warehouse rack position states",
            },
          ],
          intent: {
            label: "DESIGN INTENT",
            text: "Help users understand warehouse conditions at a glance.",
          },
        },
      ],
    },

    outcomes: [
      {
        title: "Structured approval flows",
        text: "Borrowing and returning processes were translated into clearer operational states and actions.",
      },
      {
        title: "Understandable warehouse states",
        text: "Rack position conditions were represented in a way that made warehouse organization easier to interpret.",
      },
      {
        title: "Clearer operational status",
        text: "The interface helped communicate what was happening in the workflow and what action was required.",
      },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          lead: "States are part of the experience.",
          text: "Enterprise UX often depends on clearly communicating what is happening, not just what information exists.",
        },
        {
          lead: "Actions need context.",
          text: "Users need to understand both the current state and what action they can take next.",
        },
        {
          lead: "Small UI decisions matter.",
          text: "Small decisions around status, labels, and visual representation can have a large impact in operational systems.",
        },
      ],
      note: "Good enterprise UX makes the system's state visible.",
    },
  },

  {
    id: "singkron",
    name: "SINGKRON",

    hero: {
      eyebrow: "ACADEMY PROJECT • iOS",
      title: ["SINGKRON", "Practice Vocal Through Play"],
      meta: [
        { label: "ROLE", value: "UI/UX Designer" },
        { label: "TYPE", value: "iOS Application" },
        { label: "TEAM", value: "iStack" },
      ],
      tools: ["Figma"],
      cover: "/projects/singkron/cover.jpg",
      coverAlt: "SINGKRON iOS application",
      note: "practice, but make it fun ♡",
    },

    story: {
      paragraphs: [
        "A gamified vocal training experience that uses real-time feedback to help singers practice and improve their vocal technique.",
      ],
      sideLabel: "the goal ↓",
      side: [
        "The challenge was to create a practice experience that makes vocal training more interactive and engaging, while still giving users meaningful feedback on their performance.",
      ],
    },

    challenge: {
      title: ["Making Practice", "More Engaging"],
      subtitle: "Practice can feel repetitive!",
      paragraphs: [
        "Traditional vocal practice can feel repetitive, and singers often have limited feedback when practicing on their own.",
        "How might we make vocal technique practice feel more engaging while helping singers understand their progress?",
      ],
      tags: ["Repetitive Practice", "Limited Feedback", "Practicing Alone"],
    },

    process: {
      method: ["Explore", "Define", "Design", "Prototype", "Iterate"],
      steps: [
        {
          title: "Explore & Define",
          image: "/projects/singkron/explore.jpg",
          alt: "SINGKRON exploration and concept development",
          caption: "turn practice into something singers want to come back to.",
          paragraphs: [
            "We explored the idea of turning vocal training into a game and identified the core challenge: making repeated practice feel more engaging while still providing meaningful feedback.",
          ],
        },
        {
          title: "Design the Core Loop",
          image: "/projects/singkron/core-loop.jpg",
          alt: "SINGKRON core interaction loop",
          paragraphs: [
            "We defined the experience around a simple loop: users choose a vocal technique, practice it, receive real-time feedback, improve, and progress through new challenges.",
          ],
        },
        {
          title: "Prototype & Iterate",
          image: "/projects/singkron/prototype.jpg",
          alt: "SINGKRON prototype and interface",
          paragraphs: [
            "We translated the core loop into a mobile prototype and refined the interface around feedback, progression, and the interaction between the singer and the system.",
          ],
          chips: ["Technique", "Practice", "Feedback", "Progress", "Challenge"],
        },
      ],
    },

    calls: {
      title: ["Turning Practice", "Into a Game"],
      items: [
        {
          title: "Making vocal exercises interactive",
          paragraphs: [
            "Instead of presenting vocal exercises as a traditional lesson, we designed them as interactive challenges. Users choose a vocal technique and practice it while the system evaluates their performance.",
          ],
          steps: [
            { title: "Straight", text: "Practice a controlled and stable vocal tone." },
            { title: "Vibrato", text: "Practice controlled changes in vocal pitch." },
            { title: "Belt", text: "Practice a stronger, projected vocal tone." },
          ],
          shots: [
            {
              src: "/projects/singkron/techniques.jpg",
              alt: "SINGKRON vocal technique selection",
              caption: "Choosing a vocal technique",
            },
          ],
        },
        {
          title: "Making feedback immediate",
          paragraphs: [
            "Real-time visual feedback helps users understand their performance while they are practicing, rather than waiting until the end of an exercise.",
          ],
          flow: true,
          steps: [
            { title: "Target Note" },
            { title: "Vocal Input" },
            { title: "Visual Feedback" },
          ],
          shots: [
            {
              src: "/projects/singkron/feedback.jpg",
              alt: "SINGKRON real-time vocal feedback",
              caption: "Real-time vocal feedback",
            },
          ],
        },
        {
          title: "Practice, progress, repeat",
          paragraphs: [
            "We designed the experience around a clear progression loop, where users can select a level and challenge themselves through increasingly difficult exercises.",
          ],
          flow: true,
          steps: [
            { title: "Level Selection", text: "Choose a challenge based on current skill and progression." },
            { title: "Exercise", text: "Practice vocal technique while receiving immediate feedback." },
            { title: "Result", text: "See performance feedback and understand progress." },
          ],
          shots: [
            {
              src: "/projects/singkron/progress.jpg",
              alt: "SINGKRON progression and results",
              caption: "Progression and results",
            },
          ],
          intent: {
            label: "DESIGN INTENT",
            text: "Visual cues, feedback, and progression work together to make repeated practice feel more motivating.",
          },
        },
      ],
    },

    outcomes: [
      {
        title: "A more interactive practice experience",
        text: "SINGKRON transforms vocal practice into an interactive experience by combining vocal exercises, real-time analysis, and game mechanics.",
      },
      {
        title: "Feedback within the activity",
        text: "Real-time visual feedback lets singers understand their performance while practicing.",
      },
      {
        title: "Progress with a purpose",
        text: "Level progression gives repeated practice a clearer sense of direction and motivation.",
      },
    ],

    reflection: {
      heading: ["What I", "learned"],
      learnings: [
        {
          lead: "Functionality still comes first.",
          text: "Gamification should support the core activity rather than distract from what users are trying to achieve.",
        },
        {
          lead: "Engagement comes from the loop.",
          text: "A gamified experience isn't just about adding game elements. It needs a clear interaction loop that makes the activity itself more enjoyable.",
        },
        {
          lead: "Feedback should feel useful.",
          text: "Feedback becomes more meaningful when users can immediately connect it to what they are doing.",
        },
      ],
      note: "Make the core activity rewarding, not just the interface.",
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
