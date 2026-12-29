import type { Metadata } from "next";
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
  { label: "Looking for", value: "Summer 2027 internships in mechatronics & robotics" },
];

export default function About() {
  return (
    <SiteShell>
      <section className="band band--soft" aria-labelledby="about-title">
        <div className="band-inner">
          <div className="band-head border-b border-(--hairline-on-dark) pb-5">
            <h1 id="about-title" className="display-lg">
              About
            </h1>
          </div>
          <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-20">
          <div className="space-y-6">
            <p className="body-lg text-(--on-primary-mute) opacity-90">
              Hi! I&apos;m Kevin, a senior at Brooklyn Technical High School in
              the Mechatronics &amp; Robotics program, class of 2027. I&apos;m
              based in Brooklyn, New York, and I&apos;m interested in the
              overlap between mechanical engineering and software, and in the
              tools that live in that overlap.
            </p>
            <p className="body-lg text-(--on-primary-mute) opacity-90">
              I enjoy designing and building optimized websites and automated
              systems, both on the software and hardware end. Many of my
              projects start with a problem I actually have, and I like seeing
              them through from scratch to finish.
            </p>
            <p className="body-lg text-(--on-primary-mute) opacity-90">
              I program the control system for FTC Team 27705, where I work on
              RoadRunner mecanum drive, Pinpoint localization, Limelight vision,
              and PID-controlled mechanisms. I&apos;m also the vice president of
              BTHS Action, where I help host monthly meetings for 100+ members
              and maintain the club website.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4">At a glance</p>
            <dl className="card-dark grid gap-0 overflow-hidden">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-(--hairline-on-dark) p-6 last:border-b-0"
                >
                  <dt className="eyebrow mb-2">{fact.label}</dt>
                  <dd className="text-base font-bold uppercase leading-snug tracking-[0.4px] text-(--on-primary)">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
