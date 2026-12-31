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
  discipline: "Hardware" | "Web" | "Tools";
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
    role: "Developer",
    type: "Browser robot simulator",
    discipline: "Hardware",
    summary:
      "A browser simulator for the FTC 2026–27 BIOBUZZ game, built around the ByteKnights V4 robot CAD with in-browser Java OpModes, physics, vision, and full match scoring.",
    stack: ["TypeScript", "Three.js", "WebGL", "Vite", "Java runtime"],
    live: "https://x1yl.github.io/biobuzz-sim/",
    repo: "https://github.com/x1yl/biobuzz-sim",
    image: "/projects/ftc-robot-v2.webp",
    imageAlt:
      "BIOBUZZ Sim browser simulator showing the 3D field, driver station, telemetry, and Java OpMode editor",
    featured: true,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "We needed a way to test autonomous paths, shooter tuning, and match strategy without wearing down the robot or waiting for field time. A browser simulator lets us run FTC-style Java OpModes against a physics model of the real robot.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "In-browser Java runtime for TeleOp and Autonomous OpModes, with a CodeMirror editor and live compile errors",
          "Three.js field with ByteKnights V4 CAD meshes, mecanum drive and tire-slip physics, and a CAD-accurate shooter and turret",
          "Simulated Limelight, Pinpoint odometry, servos, sensors, failure modes, and make-chance predictions",
          "Full BIOBUZZ match loop: 30-second auto, transition, 2-minute teleop, scoring, fouls, ranking points, and CSV logs",
          "Built-in rules reference, calibration guide, and scenario tests",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Keeping the browser runtime, robot API, and physics model in sync. The Java interpreter has to support the same classes and methods the OpModes use, and small geometry or control differences show up quickly in shooting accuracy and autonomous paths.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Add opponent robots and feed in more data from the actual robot so tuning in the simulator carries over with less manual calibration.",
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
    discipline: "Web",
    summary:
      "A collaborative study platform where peers can focus together in real time, with shared rooms, timers, and progress tracking.",
    stack: ["TypeScript", "Next.js", "tRPC", "Prisma", "React", "Tailwind CSS"],
    live: "https://study-room-sooty.vercel.app/",
    repo: "https://github.com/x1yl/Study-Room",
    image: "/projects/study-room-v2.webp",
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
    discipline: "Tools",
    summary:
      "A local-first tracker for college applications: deadlines, essays, checklists, and school-specific admissions data parsed from Overgrad pages.",
    stack: ["JavaScript", "localStorage", "Data parsing", "Python"],
    live: "https://college.kevinzheng.fyi",
    repo: "https://github.com/x1yl/college",
    image: "/projects/college-tracker-v2.webp",
    imageDark: "/projects/college-tracker-dark-v2.webp",
    imageAlt:
      "College Application Tracker landing page with the headline Every Application, One Place and a dashboard summary",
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
    discipline: "Web",
    summary:
      "The website for a 100+ member volunteer club: events, sign-ups, announcements, and resources in one place.",
    stack: ["TypeScript", "Next.js", "tRPC", "Prisma", "React", "Tailwind CSS"],
    live: "https://bthsaction.org/",
    image: "/projects/bths-action-v2.webp",
    imageDark: "/projects/bths-action-dark-v2.webp",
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
    discipline: "Tools",
    summary:
      "A full SAT and PSAT question bank with filters, an answer-sheet bubble map, floating Desmos and Excalidraw, and score tracking.",
    stack: ["JavaScript", "Client-side", "Data parsing", "Python"],
    live: "https://sat.kevinzheng.fyi",
    repo: "https://github.com/x1yl/sat",
    image: "/projects/sat-practice-v2.webp",
    imageDark: "/projects/sat-practice-dark-v2.webp",
    imageAlt:
      "SAT and PSAT Practice landing page with the headline Every Question, Every Rationale",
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
    discipline: "Tools",
    summary:
      "A serverless link shortener with a 30-day TTL, built for the college tracker's share URLs.",
    stack: ["Vercel", "Upstash", "Serverless", "JavaScript"],
    live: "https://links.kevinzheng.fyi/",
    repo: "https://github.com/x1yl/shorten",
    image: "/projects/kz-links-v2.webp",
    imageDark: "/projects/kz-links-dark-v2.webp",
    imageAlt: "KZ Links homepage with the headline Long Links, Cut Short and a URL form",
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
    discipline: "Web",
    summary:
      "This site: a monochrome portfolio with an animated signature, a canvas signal field, a hover work index, a filterable project explorer, case studies, a résumé, and a floating music player.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    live: "https://kevinzheng.fyi",
    repo: "https://github.com/x1yl/portfolio-new",
    image: "/projects/portfolio-v2.webp",
    imageDark: "/projects/portfolio-dark-v2.webp",
    imageAlt:
      "Portfolio homepage with a large animated Kevin Zheng signature, availability note, and a signal field background",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "I wanted a portfolio that felt like my own work instead of a template, and that made the projects easy to scan without turning into a wall of text.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A monochrome design system in D-DIN with light and dark themes, fixed gutters, and hairline structure",
          "A kinetic hero with a canvas signal field, marquee ticker, and the animated Kevin Zheng signature",
          "A hoverable work index and filterable project explorer that lead into full case studies",
          "A résumé page, contact form behind Cloudflare Turnstile, and a floating music player",
        ],
      },
      {
        heading: "The hard part",
        paragraphs: [
          "Keeping the motion and layout from competing with the work. The canvas field, signature, ticker, and hover previews all had to stay readable and stay out of the way on every screen size.",
        ],
      },
      {
        heading: "What I'd change",
        paragraphs: [
          "Add more project writeups and keep tightening the mobile and light mode details.",
        ],
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
