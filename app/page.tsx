import Link from "next/link";
import FieldCanvas from "./components/FieldCanvas";
import Marquee from "./components/Marquee";
import Signature from "./components/Signature";
import SiteShell from "./components/SiteShell";
import WorkIndex from "./components/WorkIndex";
import { FEATURED_PROJECTS } from "./lib/projects";
import { SITE } from "./lib/site";

const CAPABILITIES = [
  {
    title: "Mechanical",
    desc: "CAD, 3D printing, and mechanism design.",
    tags: ["CAD", "3D printing", "Mechanisms"],
  },
  {
    title: "Software",
    desc: "I build websites and tools with TypeScript, Next.js, Python, and Java.",
    tags: ["TypeScript", "Next.js", "Python", "Java"],
  },
  {
    title: "Systems",
    desc: "Control loops, computer vision, localization, and full-stack work.",
    tags: ["Pedro Pathing", "Limelight", "Pinpoint", "PID"],
  },
];

export default function Home() {
  return (
    <SiteShell animateNav>
      <section className="hero-stage" aria-labelledby="hero-title">
        <FieldCanvas className="hero-field" />

        <div className="hero-content">
          <h1 id="hero-title" className="sr-only">
            Kevin Zheng, mechatronics student and developer
          </h1>
          <div className="hero-signature">
            <Signature />
          </div>

          <p
            className="hero-lead animate-fade-up"
            style={{ animationDelay: "0.25s" }}
          >
            {SITE.role} in {SITE.location}.
          </p>

          <p
            className="hero-avail animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="signal-dot" aria-hidden="true" />
            {SITE.availability}
          </p>

          <div
            className="hero-actions animate-fade-up"
            style={{ animationDelay: "0.55s" }}
          >
            <a href={SITE.resumePdf} download className="btn-solid">
              Résumé ↓
            </a>
            <a href="#work" className="arrow-link">
              Selected work ↓
            </a>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "TypeScript",
          "Next.js",
          "Java",
          "Python",
          "Pedro Pathing",
          "Three.js",
        ]}
      />

      <section
        id="work"
        aria-labelledby="selected-work"
        className="band work-band scroll-mt-0"
      >
        <div className="band-inner">
          <div className="section-head">
            <h2 id="selected-work" className="section-title">
              Selected work
            </h2>
            <Link href="/projects" className="btn-ghost btn-ghost-sm">
              All projects →
            </Link>
          </div>

          <WorkIndex projects={FEATURED_PROJECTS} />
        </div>
      </section>

      <section
        aria-labelledby="capabilities-title"
        className="band band--soft cap-band"
      >
        <div className="band-inner">
          <div className="section-head">
            <h2 id="capabilities-title" className="section-title">
              Skills
            </h2>
          </div>

          <div className="cap-grid">
            {CAPABILITIES.map((item) => (
              <article key={item.title} className="cap-card">
                <h3 className="cap-title">{item.title}</h3>
                <p className="cap-desc">{item.desc}</p>
                <div className="cap-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band about-teaser-band" aria-labelledby="about-teaser">
        <div className="band-inner about-teaser-grid">
          <h2 id="about-teaser" className="section-title">
            About
          </h2>
          <div>
            <p className="about-teaser-copy">
              I&apos;m a senior at Brooklyn Technical High School in the
              Mechatronics &amp; Robotics program. I program the control system
              for FTC Team 27705, help lead BTHS Action, and build web tools for
              problems I run into.
            </p>
            <Link href="/about" className="arrow-link">
              More about me →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
