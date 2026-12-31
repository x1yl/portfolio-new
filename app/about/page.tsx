import type { Metadata } from "next";
import Signature from "../components/Signature";
import SiteShell from "../components/SiteShell";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kevin Zheng is a mechatronics and robotics student at Brooklyn Technical High School. He programs FTC robots and builds web tools.",
  alternates: { canonical: "/about" },
};

const FACTS = [
  { label: "Based in", value: SITE.location },
  { label: "Studying", value: "Mechatronics & Robotics, Brooklyn Tech '27" },
  { label: "GPA", value: "4.0" },
  {
    label: "Looking for",
    value: "Summer 2027 internships in mechatronics & robotics",
  },
];

export default function About() {
  return (
    <SiteShell>
      <section className="page-hero" aria-labelledby="about-title">
        <div className="band-inner">
          <h1 id="about-title" className="page-title">
            About
          </h1>
          <p className="page-sub">
            {SITE.role} in {SITE.location}.
          </p>
        </div>
      </section>

      <section className="band about-band" aria-label="About Kevin">
        <div className="band-inner about-grid">
          <div className="about-copy">
            <p>
              Hi! I&apos;m Kevin, a senior at Brooklyn Technical High School in
              the Mechatronics &amp; Robotics program, class of 2027. I&apos;m
              based in Brooklyn, New York, and I&apos;m interested in the
              overlap between mechanical engineering and software, and in the
              tools that live in that overlap.
            </p>
            <p>
              I enjoy designing and building optimized websites and automated
              systems, both on the software and hardware end. Many of my
              projects start with a problem I actually have, and I like seeing
              them through from scratch to finish.
            </p>
            <p>
              I program the control system for FTC Team 27705, where I work on
              Pedro Pathing mecanum drive, Pinpoint localization, Limelight
              vision, and PID-controlled mechanisms. I also built a browser
              simulator for our BIOBUZZ robot. I&apos;m the vice president of
              BTHS Action, where I help host monthly meetings for 100+ members
              and maintain the club website.
            </p>
          </div>

          <aside className="about-side">
            <dl className="fact-list">
              {FACTS.map((fact) => (
                <div key={fact.label} className="fact-row">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="about-sig" aria-hidden="true">
              <Signature />
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
