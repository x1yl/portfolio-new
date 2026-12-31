import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import PrintButton from "./PrintButton";
import PrintResume from "./PrintResume";
import {
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP,
  RESUME_PROJECTS,
  SKILL_GROUPS,
  type ResumeEntry,
} from "../lib/resume";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Kevin Zheng's résumé: mechatronics and robotics student at Brooklyn Technical High School, developer, and vice president of BTHS Action.",
  alternates: { canonical: "/resume" },
};

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="display-md">
          {entry.href ? (
            <Link
              href={entry.href}
              className="text-(--on-primary) no-underline transition-opacity hover:opacity-65"
            >
              {entry.title}
            </Link>
          ) : (
            entry.title
          )}
        </h3>
        <p className="meta-text">{entry.date}</p>
      </div>
      {(entry.subtitle || entry.location) && (
        <p className="mt-1 text-sm font-bold uppercase tracking-[0.96px] text-(--on-primary-mute)">
          {entry.subtitle}
          {entry.location ? ` · ${entry.location}` : ""}
        </p>
      )}
      {entry.bullets.length > 0 && (
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-(--on-primary-mute) opacity-85">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span
                aria-hidden
                className="mt-[0.65em] h-1.5 w-1.5 shrink-0 bg-(--signal)"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-(--hairline-on-dark) pt-8">
      <h2 className="resume-section-title">{title}</h2>
      <div className="space-y-8">{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <SiteShell>
      <div className="print:hidden">
        <section
          className="page-hero page-hero--compact"
          aria-labelledby="resume-title"
        >
          <div className="band-inner">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1
                  id="resume-title"
                  className="page-title"
                  style={{ fontSize: "clamp(2.8rem, 8vw, 6.4rem)" }}
                >
                  Kevin Zheng
                </h1>
                <p className="page-sub">
                  Mechatronics &amp; robotics student · Developer
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={SITE.resumePdf}
                  download
                  className="btn-solid"
                >
                  Download PDF ↓
                </a>
                <PrintButton />
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a href={`mailto:${SITE.email}`} className="text-link text-base">
                {SITE.email}
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-base"
              >
                github.com/x1yl
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-base"
              >
                linkedin.com/in/kevzheng
              </a>
            </div>
          </div>
        </section>

        <section className="band" style={{ paddingTop: "40px" }}>
          <div className="band-inner space-y-12">
            <Section title="Education">
              {EDUCATION.map((entry) => (
                <Entry key={entry.title} entry={entry} />
              ))}
            </Section>

            <Section title="Experience">
              {EXPERIENCE.map((entry) => (
                <Entry key={entry.title} entry={entry} />
              ))}
            </Section>

            <Section title="Leadership">
              {LEADERSHIP.map((entry) => (
                <Entry key={entry.title} entry={entry} />
              ))}
            </Section>

            <Section title="Projects">
              {RESUME_PROJECTS.map((entry) => (
                <Entry key={entry.title} entry={entry} />
              ))}
            </Section>

            <Section title="Skills">
              <div className="grid gap-8 sm:grid-cols-2">
                {Object.entries(SKILL_GROUPS).map(([group, items]) => (
                  <div key={group}>
                    <h3 className="resume-skill-title">{group}</h3>
                    <p className="text-[15px] leading-relaxed text-(--on-primary-mute) opacity-85">
                      {items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </section>
      </div>
      <PrintResume />
    </SiteShell>
  );
}
