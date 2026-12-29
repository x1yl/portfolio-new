export type ProjectSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  type: string;
  summary: string;
  stack: string[];
  live?: string;
  repo?: string;
  image?: string;
  imageDark?: string;
  imageAlt?: string;
  featured?: boolean;
  sections: ProjectSection[];
};

export const PROJECTS: Project[] = [
  {
    slug: "ftc-robot",
    title: "FTC Robot",
    year: "2026–27",
    role: "Programmer",
    type: "Competition robot",
    summary:
      "The control system for FTC Team 27705's BIOBUZZ robot: RoadRunner mecanum drive, Pinpoint localization, Limelight vision, and PID-controlled mechanisms.",
    stack: ["Java", "FTC SDK", "RoadRunner", "Limelight", "Pinpoint"],
    repo: "https://github.com/x1yl/Ftc-BioBuzz-27705",
    image: "/projects/ftc-robot.webp",
    imageAlt:
      "Diagram of the FTC Team 27705 robot control stack showing TeleOp, MecanumDrive, Limelight, Pinpoint, and mechanisms",
    featured: true,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "FTC robots have to move precisely, score reliably, and stay controllable under match pressure. Our BIOBUZZ robot needed autonomous pathing, vision alignment, and several mechanisms coordinated from one TeleOp.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "RoadRunner mecanum drive with Pinpoint odometry for autonomous paths and field-centric control",
          "Limelight 3A AprilTag detection for alignment and live telemetry",
          "PID-controlled flywheel and adjustable hood for velocity-based shooting",
          "Spindexer state machine with color sensing, sorter, and kicker",
          "TeleOp and subsystem tuning OpModes for driver control and hardware testing",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Making the subsystems behave predictably together. The spindexer has to index, sort, and feed balls while the flywheel holds a target velocity, and the drive has to hold a pose while the operator aims. I separated each mechanism into a subsystem with explicit states and added tuning OpModes so we could test hardware without running a full match.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Add automated tests around the state machines and log match data so tuning decisions come from repeated runs instead of one-off tests.",
        ],
      },
    ],
  },
  {
    slug: "study-room",
    title: "Study Room",
    year: "2026",
    role: "Full-stack developer",
    type: "Collaborative web app",
    summary:
      "A collaborative study platform where peers can focus together in real time, with shared rooms, timers, and progress tracking.",
    stack: ["TypeScript", "Next.js", "tRPC", "Prisma", "React", "Tailwind CSS"],
    live: "https://study-room-sooty.vercel.app/",
    repo: "https://github.com/x1yl/Study-Room",
    image: "/projects/study-room.webp",
    imageAlt: "Study Room landing page with the headline Study Better, Together",
    featured: true,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Studying alone is easy to postpone. Most focus timers are single-player, and group chats are full of distractions. I wanted a room where friends could commit to the same block of focus time.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "Real-time study rooms with shared focus sessions",
          "Authentication and persistent user accounts",
          "Pomodoro timers, calendar sync, and progress tracking",
          "A typed end-to-end API with tRPC and a Prisma data model",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Keeping every client in sync when a session starts, pauses, and ends. I used a typed tRPC API and a single Prisma-backed session model so every client reads the same state.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Add a lightweight guest mode so friends can join from a link before creating an account, and add presence indicators to show who is currently focusing.",
        ],
      },
    ],
  },
  {
    slug: "college-tracker",
    title: "College Application Tracker",
    year: "2025–26",
    role: "Designer & developer",
    type: "Local-first web app",
    summary:
      "A local-first tracker for college applications: deadlines, essays, checklists, and school-specific admissions data parsed from Overgrad pages.",
    stack: ["JavaScript", "localStorage", "Data parsing", "Python"],
    live: "https://college.kevinzheng.fyi",
    repo: "https://github.com/x1yl/college",
    image: "/projects/college-tracker.webp",
    imageDark: "/projects/college-tracker-dark.webp",
    imageAlt:
      "College Application Tracker dashboard showing colleges, deadlines, and application progress",
    featured: true,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "College applications spread deadlines, essay drafts, checklists, and admissions stats across a dozen tabs. Most trackers either lock your data in a backend or hide the school-specific numbers that actually help you decide where to apply.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "Everything stored locally in the browser, with backup and restore",
          "Overgrad HTML parsing for cohort stats, deadlines, and cost data",
          "Per-school essay workspace, checklist, and notes",
          "Whole-state share links compressed into the URL, no backend",
          "Dark mode and a compact dashboard view",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Compressing the entire tracker into a shareable URL without a server. I gzip the JSON state and base64url-encode it, then route it through my own shortener to keep the final link manageable.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Used for my own applications. It also became the reason I built KZ Links: the share URLs were too long to send.",
        ],
      },
    ],
  },
  {
    slug: "bths-action",
    title: "BTHS Action",
    year: "2024–Present",
    role: "Vice President & web developer",
    type: "Club website",
    summary:
      "The website for a 100+ member volunteer club: events, sign-ups, announcements, and resources in one place.",
    stack: ["TypeScript", "Next.js", "tRPC", "Prisma", "React", "Tailwind CSS"],
    live: "https://bthsaction.org/",
    image: "/projects/bths-action.webp",
    imageDark: "/projects/bths-action-dark.webp",
    imageAlt:
      "BTHS Action homepage with a photo of club members in a school hallway",
    featured: true,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A 100+ member club was coordinating volunteer events through chat messages and spreadsheets. Members needed one place to see what was happening and sign up.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "Maintained the full-stack club site: events, announcements, gallery, exec team, and resources",
          "Event sign-ups that made it easy for members to find and join volunteer work",
          "As Vice President, ran monthly meetings for 100+ members",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Making the site useful for non-technical members and execs. The navigation, event cards, and update workflow all had to be simple enough that the club could keep the site current without a developer.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Over 300 volunteer hours contributed through the site, with 100+ members using it to find events.",
        ],
      },
    ],
  },
  {
    slug: "sat-practice",
    title: "SAT Practice",
    year: "2025–26",
    role: "Developer",
    type: "Client-side study tool",
    summary:
      "A full SAT and PSAT question bank with filters, an answer-sheet bubble map, floating Desmos and Excalidraw, and score tracking.",
    stack: ["JavaScript", "Client-side", "Data parsing", "Python"],
    live: "https://sat.kevinzheng.fyi",
    repo: "https://github.com/x1yl/sat",
    image: "/projects/sat-practice.webp",
    imageDark: "/projects/sat-practice-dark.webp",
    imageAlt:
      "SAT Practice section picker showing SAT and PSAT math and English question banks",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Practice tests are behind a paywall or spread across PDFs. I wanted every available question, with explanations, in one place, with no account required.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "Full College Board question bank across SAT and PSAT math and English",
          "Domain and difficulty filters with an answer-sheet bubble map",
          "Floating Desmos and Excalidraw tools while practicing",
          "Per-section score tracking, plus import and export of progress",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Keeping thousands of questions fast in the browser. The app is entirely client-side, so I split the data by section and render only the active question set.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Add a timed full-length test mode and a spaced-repetition queue for missed questions.",
        ],
      },
    ],
  },
  {
    slug: "kz-links",
    title: "KZ Links",
    year: "2025–26",
    role: "Developer",
    type: "Serverless API",
    summary:
      "A serverless link shortener with a 30-day TTL, built for the college tracker's share URLs.",
    stack: ["Vercel", "Upstash", "Serverless", "JavaScript"],
    live: "https://links.kevinzheng.fyi/",
    repo: "https://github.com/x1yl/shorten",
    image: "/projects/kz-links.webp",
    imageDark: "/projects/kz-links-dark.webp",
    imageAlt: "KZ Links homepage with a URL input and a shorten button",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "The college tracker's share links were too long to send. I needed a shortener I could own, with an expiry so old links do not live forever.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A zero-dependency Upstash REST client",
          "30-day TTL on every short link",
          "Open CORS so any of my sites can mint links",
          "A minimal front end for creating and copying links",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Keeping it dependency-free and edge-friendly. The whole API is a thin wrapper around Upstash's REST API, so there is very little to maintain.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Add per-link analytics and a custom alias option.",
        ],
      },
    ],
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    year: "2026",
    role: "Designer & developer",
    type: "Personal site",
    summary:
      "This site: a black-canvas portfolio with D-DIN display type, an animated signature, hairline structure, case studies, a résumé, and a floating music player.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    live: "https://kevinzheng.fyi",
    repo: "https://github.com/x1yl/portfolio",
    image: "/projects/portfolio.webp",
    imageDark: "/projects/portfolio-dark.webp",
    imageAlt:
      "Portfolio homepage with an animated Kevin Zheng signature, availability note, and selected work",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A portfolio should feel like the person who made it, not a template. I wanted something bold and typographic: a black canvas, oversized uppercase type, and hairline structure that gets out of the way.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A black-canvas design system in D-DIN with uppercase display tiers, hairline rules, and ghost pill buttons",
          "A typography-led hero built around the animated SVG signature and hairline spec rows",
          "Project case studies, an HTML résumé, and a contact form behind Cloudflare Turnstile",
          "A floating music player that stays out of the way",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Keeping the page quiet while still feeling designed. The type does the work; hairlines, spacing, and a single ghost pill per band carry the structure.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Keep the motion quieter and let the projects do more of the talking. This version is the start of that.",
        ],
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
