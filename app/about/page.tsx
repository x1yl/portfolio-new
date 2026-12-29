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
  { label: "GPA", value: "3.7" },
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
              I&apos;m a senior at Brooklyn Technical High School, class of
              2027, in the Mechatronics &amp; Robotics program. I&apos;m
              interested in the overlap between mechanical engineering and
              software, and in the tools that live in that overlap.
            </p>
            <p className="body-lg text-(--on-primary-mute) opacity-90">
              I also program the control system for FTC Team 27705, where I work
              on RoadRunner drive code, sensor integration, and mechanism
              control.
            </p>
            <p className="body-lg text-(--on-primary-mute) opacity-90">
              Most of what I build starts with something I actually need. This
              past year that meant a college application tracker, a question
              bank for SAT practice, and a link shortener for the share URLs
              that got too long. I care about interfaces that are fast,
              readable, and honest about what they do.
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
